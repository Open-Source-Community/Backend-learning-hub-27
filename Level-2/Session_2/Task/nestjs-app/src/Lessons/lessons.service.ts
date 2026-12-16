import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateLessonDto } from "./dtos/Create-Lesson-Dto.js";

@Injectable()
export class LessonsService {
    private lessons: CreateLessonDto []= [];
    
        public addLesson(courseId : number, body:CreateLessonDto){
            this.lessons.push({...body, courseId});
            return { message : "lesson added successfully" };
        }
    
        public getAllLessons(courseId : number){
            const lessons = this.lessons.find(l => l.courseId === courseId);
            if(!lessons){
                throw new NotFoundException;
            }
            return lessons;
        }
    
        public deleteLesson(id : number){
            const lesson = this.lessons.find(l => l.id === id);
            if(!lesson){
                throw new NotFoundException;
            }
            return { message : "deleted successfully"};
        }
}