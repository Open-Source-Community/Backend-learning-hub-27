import { create_lesson_DTO } from './DTOs/create-lessons-dto.js';
import { CoursesService } from '../courses/courses.service.js';
import { update_lesson_DTO } from './DTOs/update-lessons-dto.js';
export interface lesson {
    course_id: number;
    lesson_id: number;
    title: string;
    content: string;
    order: number;
}
export declare class LessonsService {
    private readonly courses_service;
    constructor(courses_service: CoursesService);
    private lessons;
    private next_id;
    create(course_id: string, body: create_lesson_DTO): lesson;
    get_all_lessons(course_id: string): lesson[];
    delete_lesson(id: string): {
        message: string;
    };
    reorder(courseId: string, body: update_lesson_DTO): lesson[];
}
