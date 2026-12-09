var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { LessonsService } from './lessons.service.js';
import { create_lesson_DTO } from './DTOs/create-lessons-dto.js';
import { update_lesson_DTO } from './DTOs/update-lessons-dto.js';
let LessonsController = class LessonsController {
    lesson_service;
    constructor(lesson_service) {
        this.lesson_service = lesson_service;
    }
    create_lesson(courseId, body) {
        return this.lesson_service.create(courseId, body);
    }
    get_all_lessons(courseId) {
        return this.lesson_service.get_all_lessons(courseId);
    }
    delete_lesson(id) {
        return this.lesson_service.delete_lesson(id);
    }
    reorder(courseId, body) {
        return this.lesson_service.reorder(courseId, body);
    }
};
__decorate([
    Post(`/courses/:courseId/lessons`),
    __param(0, Param(`courseId`)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_lesson_DTO]),
    __metadata("design:returntype", void 0)
], LessonsController.prototype, "create_lesson", null);
__decorate([
    Get(`/courses/:courseId/lessons`),
    __param(0, Param(`courseId`)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LessonsController.prototype, "get_all_lessons", null);
__decorate([
    Delete(`/lessons/:id`),
    __param(0, Param(`id`)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LessonsController.prototype, "delete_lesson", null);
__decorate([
    Patch(`courses/:courseId/lessons/reorder`),
    __param(0, Param(`courseId`)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_lesson_DTO]),
    __metadata("design:returntype", void 0)
], LessonsController.prototype, "reorder", null);
LessonsController = __decorate([
    Controller(),
    __metadata("design:paramtypes", [LessonsService])
], LessonsController);
export { LessonsController };
//# sourceMappingURL=lessons.controller.js.map