variable "aws_region" {
  description = "AWS Region For All Resources."

  type    = string
  default = "us-east-1"
}

variable "token" {
  type        = string
  description = "github token to connect github repo"
  # default     = "" # "Your Gitub Token"
}

variable "repository" {
  type        = string
  description = "github repo url"
  default     = "https://github.com/CTB333/PKP_2025" # "YOUR SOURCE-CODE REPO URL"
}

variable "app_name" {
  type        = string
  description = "Application Name"
  default     = "PKP"
}

variable "app_root" {
  type        = string
  description = "AWS Amplify App Root Dir"
  default     = "client/web"
}

variable "branch_name" {
  type        = string
  description = "AWS Amplify App Repo Branch Name"
  default     = "main"
}


variable "domain_name" {
  type        = string
  description = "AWS Amplify Domain Name"
  default     = "pokopala.com"
}

variable "admin_policy" {
  type        = string
  default     = "arn:aws:iam::aws:policy/AdministratorAccess-Amplify"
  description = "Default Build Policy For Amplify"
}

variable "backend_policy" {
  type        = string
  default     = "arn:aws:iam::aws:policy/service-role/AmplifyBackendDeployFullAccess"
  description = "Default Backend Policy For Amplify"
}

variable "lambda_exec_policy" {
  type        = string
  default     = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
  description = "Default Execution Policy For Lambda"
}

variable "lambda_output_path" {
  type        = string
  default     = "/tmp/lambda.zip"
  description = "Path To Store Lamda Handler Zip File"
}

variable "mongo_db_url_location" {
  type        = string
  description = "The URL Location For Mongo DB" # In similar format to: <abc...>:<abc...>@<abc...>.<abc...>.mongod.net
  # default = ""
}

variable "mongo_db_env" {
  type        = string
  description = "The Environment For Mongo DB" # 'testing' or 'production'
  default     = "production"
}

variable "api_client_token" {
  type        = string
  description = "A token to allow authorized clients to access the api"
  # default = ""
}
