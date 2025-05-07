import { getModelForClass, modelOptions, prop } from "@typegoose/typegoose";
import mongoose, { Types } from "mongoose";
import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
  Handler,
} from "aws-lambda";
import Validator from "validatorjs";

type IWaitlist = {
  waitlistId: string;
  name: string;
  email: string;
  idea: string;
  sendEmail: boolean;
};

@modelOptions({
  schemaOptions: {
    collection: "Waitlist",
  },
})
class Waitlist implements IWaitlist {
  @prop({ type: String, required: true })
  waitlistId: string;
  @prop({ type: String, required: true })
  name: string;
  @prop({ type: String, required: true })
  email: string;
  @prop({ type: String, required: true })
  idea: string;
  @prop({ type: Boolean, required: true })
  sendEmail: boolean;

  constructor(props: IWaitlist) {
    this.waitlistId = props.waitlistId;
    this.name = props.name;
    this.email = props.email;
    this.idea = props.idea;
    this.sendEmail = props.sendEmail;
  }

  toWaitlist() {
    return new Waitlist(this);
  }
}

const connectMongo = async () => {
  const mongoUrl = `mongodb+srv://${process.env.MONGO_URL_LOCATION}/${process.env.MONGO_ENV}?retryWrites=true&w=majority`;

  await mongoose.connect(mongoUrl, {
    connectTimeoutMS: 25000,
    socketTimeoutMS: 25000,
    family: 4,
    autoIndex: true,
  });
};

const createModel = () => {
  const WaitlistModel = getModelForClass(Waitlist);
  return WaitlistModel;
};

const validateBody = (body: any) => {
  const rules = {
    name: `required|string|min:2`,
    email: `required|string|email`,
    idea: `present|string|min:0`,
    sendEmail: `required|boolean`,
  };
  let validator = new Validator(body, rules);

  errorOutOnValidation(validator);

  return {
    name: body.name as string,
    email: body.email as string,
    idea: body.idea as string,
    sendEmail: body.sendEmail as boolean,
  };
};

const validateToken = (body: any) => {
  const rules = {
    apiToken: "required",
  };
  let validator = new Validator(body, rules);

  errorOutOnValidation(validator);

  if (body.apiToken !== process.env.API_CLIENT_TOKEN)
    throw new Error(`Invalid API token`);
};

const errorOutOnValidation = (validator: Validator.Validator<any>) => {
  if (validator.passes()) return;

  const allErrors = validator.errors.all();

  for (let key in allErrors) {
    const error = validator.errors.first(key);

    if (error) throw new Error(error);
  }
};

const toString = (val: any, logs = false) =>
  logs ? JSON.stringify(val, null, 2) : JSON.stringify(val);

export const handler: Handler = async (event: APIGatewayProxyEvent) => {
  const response: APIGatewayProxyResult = {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
    body: `{}`,
  };
  const bodyJson = event.body;

  try {
    if (!bodyJson) throw new Error(`Missing request body`);

    validateToken(JSON.parse(bodyJson));

    await connectMongo();
    const WaitlistModel = createModel();

    const body = validateBody(JSON.parse(bodyJson));

    const waitlist = new Waitlist({
      waitlistId: new Types.ObjectId().toString(),
      ...body,
    });

    await WaitlistModel.create([waitlist]);

    response.body = toString({
      waitlist,
    });
  } catch (error: any) {
    response.body = toString({
      error: typeof error === "string" ? error : error.message,
    });
  }

  return response;
};
