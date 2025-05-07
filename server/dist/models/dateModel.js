"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventDate = void 0;
const typegoose_1 = require("@typegoose/typegoose");
class EventDate {
    constructor(props) {
        this.dateId = props.dateId;
        this.start = props.start;
        this.end = props.end;
    }
    toDate() {
        return new EventDate(this);
    }
}
exports.EventDate = EventDate;
__decorate([
    (0, typegoose_1.prop)({ type: String, required: true })
], EventDate.prototype, "dateId", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: Number, required: true })
], EventDate.prototype, "start", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: Number })
], EventDate.prototype, "end", void 0);
