import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateLessonDto } from "./dtos/Create-Lesson-Dto.js";

@Injectable()
export class LessonsService {
    private lessons: CreateLessonDto []= [];
    
    public addLesson(courseId : number, body:CreateLessonDto){
        this.lessons.push({
            ...body, 
            id: this.lessons.length + 1,
            courseId});
        return { message : "lesson added successfully" };
    }

    public getAllLessons(courseId : number){
        const lessons = this.lessons.filter(l => l.courseId === courseId);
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
        this.lessons = this.lessons.filter(l => l.id !== id);
        return { message : "deleted successfully"};
    }
}