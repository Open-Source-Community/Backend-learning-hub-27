import { create_course_DTO } from './DTOs/create-courses-dto.js';
import { update_course_DTO } from './DTOs/update-courses-dto.js';
export interface course {
    id: number;
    title: string;
    description: string;
    instructor: string;
    category: string;
    duration: number;
}
export declare class CoursesService {
    private courses;
    create(body: create_course_DTO): course;
    get_course(id: string): course;
    get_course_by_title(title?: string): course[];
    update_course(id: string, body: update_course_DTO): course;
    delete(id: string): {
        message: string;
    };
}
