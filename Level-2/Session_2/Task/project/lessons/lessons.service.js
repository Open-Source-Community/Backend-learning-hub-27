var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { CoursesService } from '../courses/courses.service.js';
let LessonsService = class LessonsService {
    courses_service;
    constructor(courses_service) {
        this.courses_service = courses_service;
    }
    lessons = [
        { course_id: 1, lesson_id: 1, title: "Difference between SP and OOP",
            content: "Too long", order: 1 },
        { course_id: 1, lesson_id: 2, title: "OverLoading",
            content: "long", order: 2 }
    ];
    next_id = 3;
    create(course_id, body) {
        this.courses_service.get_course(course_id);
        const new_lesson = {
            course_id: parseInt(course_id),
            lesson_id: this.next_id++,
            title: body.title,
            content: body.content,
            order: body.order
        };
        this.lessons.push(new_lesson);
        return new_lesson;
    }
    get_all_lessons(course_id) {
        this.courses_service.get_course(course_id);
        const lessons_of_course = this.lessons.filter((lesson) => lesson.course_id === parseInt(course_id))
            .sort((a, b) => a.order - b.order);
        return lessons_of_course;
    }
    delete_lesson(id) {
        const index = this.lessons.findIndex(lesson => lesson.lesson_id === parseInt(id));
        if (index === -1) {
            throw new NotFoundException("Lesson not Found");
        }
        this.lessons.splice(index, 1);
        return { message: "Lesson deleted" };
    }
    reorder(courseId, body) {
        this.courses_service.get_course(courseId);
        if (!body.lesson_IDs || body.lesson_IDs.length === 0) {
            throw new NotFoundException(`Enter IDs of lessons`);
        }
        for (let i = 0; i < body.lesson_IDs?.length; i++) {
            const lessonId = body.lesson_IDs[i];
            const found_lesson = this.lessons.find((lesson) => lesson.lesson_id === lessonId &&
                lesson.course_id === parseInt(courseId));
            if (!found_lesson)
                throw new NotFoundException(`Lesson not found`);
            found_lesson.order = i + 1;
        }
        return this.get_all_lessons(courseId);
    }
};
LessonsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [CoursesService])
], LessonsService);
export { LessonsService };
//# sourceMappingURL=lessons.service.js.map