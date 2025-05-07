import {IUser} from './user';

export type Rating = 0 | 0.5 | 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5;

export const AllRatings = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];

export enum ReviewType {
  Service = 'Service',
  Event = 'Event',
  User = 'User',
}

export type IReview = {
  reviewId: string;
  authorId: string;
  subjectId: string;
  title: string;
  desc: string;
  rating: Rating;
  creationDate: number;
  type: ReviewType;
};

export type IAuthorReview = IReview & {
  author: IUser;
};

export type IReviewService = IReview & {
  serviceId: string;
};

export type IReviewEvent = IReview & {
  eventId: string;
};

export type IReviewUser = IReview & {};
