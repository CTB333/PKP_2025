import {
  getDiscriminatorModelForClass,
  getModelForClass,
  modelOptions,
  prop,
} from "@typegoose/typegoose";
import {
  IAuthorReview,
  IReview,
  IReviewEvent,
  IReviewService,
  IReviewUser,
  Rating,
  ReviewType,
} from "../interfaces/reviews";
import { IUser } from "../interfaces/user";

@modelOptions({
  schemaOptions: { collection: "Reviews", discriminatorKey: "type" },
})
export class Review implements IReview {
  @prop({ type: String, required: true, unique: true })
  reviewId: string;
  @prop({ type: String, required: true })
  authorId: string;
  @prop({ type: String, required: true })
  subjectId: string;
  @prop({ type: String, required: true })
  title: string;
  @prop({ type: String, required: true })
  desc: string;
  @prop({ type: Number, required: true })
  rating: Rating;
  @prop({ type: Number, required: true })
  creationDate: number;
  @prop({ type: String, required: true })
  type: ReviewType;

  constructor(props: IReview) {
    this.reviewId = props.reviewId;
    this.authorId = props.authorId;
    this.subjectId = props.subjectId;
    this.title = props.title;
    this.desc = props.desc;
    this.rating = props.rating;
    this.creationDate = props.creationDate;
    this.type = props.type;
  }

  toReview() {
    return new Review(this);
  }

  toAuthorReview(user: IUser): IAuthorReview {
    return { ...this.toReview(), author: user };
  }
}

export class ReviewService extends Review implements IReviewService {
  @prop({ type: String, required: true })
  serviceId: string;

  constructor(props: IReviewService) {
    super(props);
    this.serviceId = props.serviceId;
  }

  toReview() {
    return new ReviewService(this);
  }
}

export class ReviewEvent extends Review implements IReviewEvent {
  @prop({ type: String, required: true })
  eventId: string;

  constructor(props: IReviewEvent) {
    super(props);
    this.eventId = props.eventId;
  }

  toReview() {
    return new ReviewEvent(this);
  }
}

export class ReviewUser extends Review implements IReviewUser {
  constructor(props: IReviewUser) {
    super(props);
  }

  toReview() {
    return new ReviewUser(this);
  }
}

const ReviewModel = getModelForClass(Review);

export const ReviewServiceModel = getDiscriminatorModelForClass(
  ReviewModel,
  ReviewService,
  ReviewType.Service
);
export const ReviewEventModel = getDiscriminatorModelForClass(
  ReviewModel,
  ReviewEvent,
  ReviewType.Event
);
export const ReviewUserModel = getDiscriminatorModelForClass(
  ReviewModel,
  ReviewUser,
  ReviewType.User
);

export default ReviewModel;
