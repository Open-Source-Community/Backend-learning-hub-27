import { CoursesService } from './courses.service.js';
import { create_course_DTO } from './DTOs/create-courses-dto.js';
import { update_course_DTO } from './DTOs/update-courses-dto.js';
export declare class CoursesController {
    private readonly courses_service;
    constructor(courses_service: CoursesService);
    create_course(body: create_course_DTO): import("./courses.service.js").course;
    get_course_by_title(title?: string): import("./courses.service.js").course[];
    get_course(id: string): import("./courses.service.js").course;
    update_course(id: string, body: update_course_DTO): import("./courses.service.js").course;
    delete_course(id: string): {
        message: string;
    };
}
