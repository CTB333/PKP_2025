"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var Event_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventModel = exports.Event = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const dateModel_1 = require("./dateModel");
let Event = Event_1 = class Event {
    constructor(props) {
        this.eventId = props.eventId;
        this.title = props.title;
        this.desc = props.desc;
        this.dates = props.dates.map((date) => new dateModel_1.EventDate(date));
        this.organizerId = props.organizerId;
        this.image = props.image;
    }
    toEvent() {
        return new Event_1(this);
    }
};
exports.Event = Event;
__decorate([
    (0, typegoose_1.prop)({ type: String, required: true, unique: true })
], Event.prototype, "eventId", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: String, required: true })
], Event.prototype, "title", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: String, required: true })
], Event.prototype, "desc", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: () => [dateModel_1.EventDate], required: true, _id: false }, typegoose_1.PropType.ARRAY)
], Event.prototype, "dates", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: String, required: true })
], Event.prototype, "organizerId", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: String, required: true })
], Event.prototype, "image", void 0);
exports.Event = Event = Event_1 = __decorate([
    (0, typegoose_1.modelOptions)({ schemaOptions: { collection: "Events" } })
], Event);
exports.EventModel = (0, typegoose_1.getModelForClass)(Event);
