import {
  getModelForClass,
  modelOptions,
  prop,
  PropType,
  ReturnModelType,
} from "@typegoose/typegoose";
import mongoose, { Mongoose, Types } from "mongoose";
import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
  Handler,
} from "aws-lambda";
import Validator from "validatorjs";
import {
  BeAnObject,
  IObjectWithTypegooseFunction,
} from "@typegoose/typegoose/lib/types";

type MongoDoc<T> = mongoose.Document<unknown, BeAnObject, T> &
  Omit<
    T & {
      _id: mongoose.Types.ObjectId;
    },
    "typegooseName"
  > &
  IObjectWithTypegooseFunction;

type IWaitlist = {
  waitlistId: string;
  name: string;
  email: string;
  showOrganizerForm: boolean;
  showVendorForm: boolean;
  vendorQuestions: IWaitlistQuestion[];
  organizerQuestions: IWaitlistQuestion[];
  sendEmail: boolean;
};
type IWaitlistQuestion = {
  question: string;
  answer: string;
};

export class WaitlistQuestion implements IWaitlistQuestion {
  @prop({ type: String })
  question: string;
  @prop({ type: String })
  answer: string;

  constructor(props: IWaitlistQuestion) {
    this.question = props.question;
    this.answer = props.answer;
  }

  toWaitlistQuestion() {
    return new WaitlistQuestion(this);
  }
}

@modelOptions({
  schemaOptions: {
    collection: "Waitlist",
  },
})
export class Waitlist implements IWaitlist {
  @prop({ type: String, required: true })
  waitlistId: string;
  @prop({ type: String, required: true })
  name: string;
  @prop({ type: String, required: true })
  email: string;
  @prop({ type: Boolean, required: true })
  sendEmail: boolean;
  @prop({ type: Boolean, required: true })
  showOrganizerForm: boolean;
  @prop({ type: Boolean, required: true })
  showVendorForm: boolean;
  @prop(
    { type: () => [WaitlistQuestion], default: [], required: true, _id: false },
    PropType.ARRAY
  )
  vendorQuestions: IWaitlistQuestion[];
  @prop(
    { type: () => [WaitlistQuestion], default: [], required: true, _id: false },
    PropType.ARRAY
  )
  organizerQuestions: IWaitlistQuestion[];

  constructor(props: IWaitlist) {
    this.waitlistId = props.waitlistId;
    this.name = props.name;
    this.email = props.email;
    this.sendEmail = props.sendEmail;
    this.showOrganizerForm = props.showOrganizerForm;
    this.showVendorForm = props.showVendorForm;
    this.vendorQuestions = props.vendorQuestions;
    this.organizerQuestions = props.organizerQuestions;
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
  const waitlistRules = {
    name: `required|string|min:2`,
    email: `required|string|email`,
    idea: `present|string|min:0`,
    sendEmail: `required|boolean`,
    showOrganizerForm: `required|boolean`,
    showVendorForm: `required|boolean`,
    vendorQuestions: `required|array`,
    organizerQuestions: `required|array`,
  };

  let validator = new Validator(body?.waitlist, waitlistRules);

  errorOutOnValidation(validator);

  return {
    waitlistId: body?.waitlist?.waitlistId as string | undefined,
    name: body.waitlist.name as string,
    email: body.waitlist.email as string,
    sendEmail: body.waitlist.sendEmail as boolean,
    showOrganizerForm: body.waitlist.showOrganizerForm as boolean,
    showVendorForm: body.waitlist.showVendorForm as boolean,
    vendorQuestions: body.waitlist.vendorQuestions as IWaitlistQuestion[],
    organizerQuestions: body.waitlist.organizerQuestions as IWaitlistQuestion[],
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

const findByIdError = async (
  Model: ReturnModelType<typeof Waitlist, BeAnObject>,
  waitlistId: string
) => {
  const waitlist = await Model.findOne({ waitlistId });
  if (!waitlist) throw new Error(`Could not find waitlist`);
  return waitlist as MongoDoc<Waitlist>;
};

const findByEmailError = async (
  Model: ReturnModelType<typeof Waitlist, BeAnObject>,
  email: string
) => {
  const waitlist = await Model.findOne({ email });
  if (!waitlist) throw new Error(`Could not find waitlist`);
  return waitlist as MongoDoc<Waitlist>;
};

const updateById = async (
  Model: ReturnModelType<typeof Waitlist, BeAnObject>,
  waitlistId: string,
  waitlistData: IWaitlist
) => {
  await Model.updateOne({ waitlistId: waitlistId }, new Waitlist(waitlistData));
  return findByIdError(Model, waitlistId);
};

const createWaitlist = async (
  Model: ReturnModelType<typeof Waitlist, BeAnObject>,
  waitlistData: IWaitlist
) => {
  const waitlist = new Waitlist(waitlistData);
  const mongoDoc = (await Model.create([waitlist]))[0];
  return mongoDoc as MongoDoc<Waitlist>;
};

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

    const rawData = JSON.parse(bodyJson);

    const data = validateBody(rawData);

    if (rawData?.oldFormId) {
      const waitlist = await findByIdError(WaitlistModel, rawData.oldFormId);

      response.body = toString({ waitlist: waitlist!.toWaitlist() });
      return;
    }

    let waitlist: MongoDoc<Waitlist>;

    if (data.waitlistId) {
      try {
        waitlist = await updateById(
          WaitlistModel,
          data.waitlistId,
          data as IWaitlist
        );
      } catch (err) {
        data.waitlistId = undefined;
      }
    }

    if (!data.waitlistId) {
      try {
        waitlist = await findByEmailError(WaitlistModel, data.email);
      } catch (err) {
        waitlist = await createWaitlist(WaitlistModel, {
          ...data,
          waitlistId: new Types.ObjectId().toString(),
        });
      }
    }

    response.body = toString({ waitlist: waitlist!.toWaitlist() });
  } catch (error: any) {
    response.body = toString({
      error: typeof error === "string" ? error : error.message,
    });
  }

  return response;
};
