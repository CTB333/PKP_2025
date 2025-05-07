# Create Lambda Function

# # Setup Lamda Source File

resource "terraform_data" "bootstrap" {
  triggers_replace = [
    # "${timestamp()}" # Use To Reload File Every Run
    local.lambda_md5 # Use To Reload File On Change Detection
  ]

  provisioner "local-exec" {
    command     = "npm run build"
    working_dir = "${path.module}/lambda/feedback"
  }
}

locals {
  lambda_md5 = filemd5("${path.module}/lambda/feedback/index.ts")
}

data "archive_file" "lambda_zip_file" {
  type             = "zip"
  source_dir       = "${path.module}/lambda/feedback/dist"
  output_file_mode = "0666"
  output_path      = "${path.module}${var.lambda_output_path}"

  depends_on = [terraform_data.bootstrap]
}

# # Setup Lambda Policy

data "aws_iam_policy_document" "policy_doc" {
  statement {
    effect  = "Allow"
    actions = ["sts:AssumeRole"]
    principals {
      type        = "Service"
      identifiers = ["lambda.amazonaws.com"]
    }
  }
}

resource "aws_iam_role" "lambda_role" {
  assume_role_policy = data.aws_iam_policy_document.policy_doc.json
  name               = "PKP-Lambda-Role"
}

resource "aws_iam_role_policy_attachment" "lambda_exec_policy" {
  policy_arn = var.lambda_exec_policy
  role       = aws_iam_role.lambda_role.name
}

# # Connect Lambda

resource "aws_lambda_function" "feedback" {
  role = aws_iam_role.lambda_role.arn

  function_name    = "ShareFeedbackFunction"
  filename         = data.archive_file.lambda_zip_file.output_path
  handler          = "index.handler"
  runtime          = "nodejs16.x"
  timeout          = 30
  source_code_hash = data.archive_file.lambda_zip_file.output_base64sha256

  environment {
    variables = {
      MONGO_URL_LOCATION = var.mongo_db_url_location
      MONGO_ENV          = var.mongo_db_env
      API_CLIENT_TOKEN   = var.api_client_token
    }
  }
}

#  Create API Gateway

resource "aws_api_gateway_rest_api" "api" {
  name        = var.app_name
  description = "API for collecting feedback from users"

  endpoint_configuration {
    types = ["REGIONAL"]
  }
}

resource "aws_api_gateway_resource" "api_parent_resource" {
  parent_id   = aws_api_gateway_rest_api.api.root_resource_id
  path_part   = "waitlist"
  rest_api_id = aws_api_gateway_rest_api.api.id
}

resource "aws_api_gateway_resource" "api_child_resource" {
  parent_id   = aws_api_gateway_resource.api_parent_resource.id
  path_part   = "create"
  rest_api_id = aws_api_gateway_rest_api.api.id
}

resource "aws_api_gateway_method" "post_method" {
  authorization = "NONE"
  http_method   = "POST"
  resource_id   = aws_api_gateway_resource.api_child_resource.id
  rest_api_id   = aws_api_gateway_rest_api.api.id
}

resource "aws_api_gateway_method" "cors_method" {
  authorization = "NONE"
  http_method   = "OPTIONS"
  resource_id   = aws_api_gateway_resource.api_child_resource.id
  rest_api_id   = aws_api_gateway_rest_api.api.id
}

resource "aws_api_gateway_method_response" "cors_response_200" {
  rest_api_id = aws_api_gateway_rest_api.api.id
  resource_id = aws_api_gateway_resource.api_child_resource.id
  http_method = aws_api_gateway_method.cors_method.http_method

  status_code = 200
  response_models = {
    "application/json" = "Empty"
  }
  response_parameters = {
    "method.response.header.Access-Control-Allow-Headers" = true,
    "method.response.header.Access-Control-Allow-Methods" = true,
    "method.response.header.Access-Control-Allow-Origin"  = true
  }

  depends_on = [aws_api_gateway_method.cors_method]
}

resource "aws_api_gateway_integration" "cors_integration" {
  resource_id = aws_api_gateway_resource.api_child_resource.id
  rest_api_id = aws_api_gateway_rest_api.api.id
  http_method = aws_api_gateway_method.cors_method.http_method

  type = "MOCK"
  request_templates = {
    "application/json" = jsonencode(
      {
        statusCode = 200
      }
    )
  }

  depends_on = [aws_api_gateway_method.cors_method]
}

resource "aws_api_gateway_integration" "post_integration" {
  http_method = aws_api_gateway_method.post_method.http_method
  resource_id = aws_api_gateway_resource.api_child_resource.id
  rest_api_id = aws_api_gateway_rest_api.api.id

  type                    = "AWS_PROXY"
  integration_http_method = "POST"
  uri                     = aws_lambda_function.feedback.invoke_arn

  depends_on = [aws_lambda_function.feedback]
}

resource "aws_api_gateway_integration_response" "cors_integration_response" {
  http_method = aws_api_gateway_integration.cors_integration.http_method
  resource_id = aws_api_gateway_resource.api_child_resource.id
  rest_api_id = aws_api_gateway_rest_api.api.id

  status_code = aws_api_gateway_method_response.cors_response_200.status_code
  response_parameters = {
    "method.response.header.Access-Control-Allow-Headers" = "'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token'",
    "method.response.header.Access-Control-Allow-Methods" = "'GET,OPTIONS,POST,PUT'",
    "method.response.header.Access-Control-Allow-Origin"  = "'*'"
  }

  depends_on = [aws_api_gateway_integration.cors_integration, aws_api_gateway_method_response.cors_response_200]
}

resource "aws_api_gateway_deployment" "api_deployment" {
  rest_api_id = aws_api_gateway_rest_api.api.id
  stage_name  = "dev"

  triggers = {
    redeployment = sha1(jsonencode([
      aws_api_gateway_resource.api_child_resource.id,
      aws_api_gateway_method.post_method.id,
      aws_api_gateway_integration.post_integration.id
    ]))
  }

  lifecycle {
    create_before_destroy = true
  }

  depends_on = [aws_api_gateway_integration.post_integration]
}

resource "aws_lambda_permission" "permission" {
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.feedback.function_name
  principal     = "apigateway.amazonaws.com" # Who will be calling the lambda function
  statement_id  = "AllowExecution"
  source_arn    = "${aws_api_gateway_rest_api.api.execution_arn}/*/*"
}

output "invoke_api" {
  value = aws_api_gateway_deployment.api_deployment.invoke_url
}

output "waitlist_url" {
  value = "${aws_api_gateway_deployment.api_deployment.invoke_url}/${aws_api_gateway_resource.api_parent_resource.path_part}/${aws_api_gateway_resource.api_child_resource.path_part}"
}
