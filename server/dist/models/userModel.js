"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var User_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = exports.User = void 0;
const typegoose_1 = require("@typegoose/typegoose");
let User = User_1 = class User {
    constructor(props) {
        this.userId = props.userId;
        this.userName = props.userName;
        this.firstName = props.firstName;
        this.lastName = props.lastName;
        this.email = props.email;
        this.phone = props.phone;
        this.age = props.age;
        this.password = props.password;
        this.events = props.events;
    }
    toUser() {
        return new User_1(this);
    }
};
exports.User = User;
__decorate([
    (0, typegoose_1.prop)({ type: String, required: true, unique: true })
], User.prototype, "userId", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: String, required: true, unique: true })
], User.prototype, "userName", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: String, required: true, unique: true })
], User.prototype, "email", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: String, required: true })
], User.prototype, "firstName", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: String, required: true })
], User.prototype, "lastName", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: String, required: true })
], User.prototype, "phone", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: Number, required: true })
], User.prototype, "age", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: String, required: true })
], User.prototype, "password", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: String, required: true, default: [] }, typegoose_1.PropType.ARRAY)
], User.prototype, "events", void 0);
exports.User = User = User_1 = __decorate([
    (0, typegoose_1.modelOptions)({
        schemaOptions: {
            collection: "Users",
        },
    }),
    (0, typegoose_1.index)({ email: 1, userId: 1, userName: 1 }, { unique: true })
], User);
exports.UserModel = (0, typegoose_1.getModelForClass)(User);
