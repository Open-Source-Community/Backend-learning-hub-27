import { LessonsService } from './lessons.service.js';
import { create_lesson_DTO } from './DTOs/create-lessons-dto.js';
import { update_lesson_DTO } from './DTOs/update-lessons-dto.js';
export declare class LessonsController {
    private readonly lesson_service;
    constructor(lesson_service: LessonsService);
    create_lesson(courseId: string, body: create_lesson_DTO): import("./lessons.service.js").lesson;
    get_all_lessons(courseId: string): import("./lessons.service.js").lesson[];
    delete_lesson(id: string): {
        message: string;
    };
    reorder(courseId: string, body: update_lesson_DTO): import("./lessons.service.js").lesson[];
}
