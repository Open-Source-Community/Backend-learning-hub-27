import { Body, Controller, Delete, Get, NotFoundException, Param, ParseIntPipe, Post } from "@nestjs/common"; 
import { CreateLessonDto } from "./dtos/Create-Lesson-Dto.js";
import { NotFoundError } from "rxjs";

@Controller()
export class leassonsController {
    /*
    PATCH /courses/:courseId/lessons/reorder Change the order of lessons within a course``
    */
    private lessons: CreateLessonDto []= [];

    @Post("/courses/:courseId/lessons")
    public addLesson(
        @Param("courseId", ParseIntPipe) courseId : number,
        @Body() body:CreateLessonDto){
        this.lessons.push({...body, courseId});
        return { message : "lesson added successfully" };
    }

    @Get("/courses/:courseId/lessons")
    public getAllLessons(@Param("courseId", ParseIntPipe) courseId : number){
        const lessons = this.lessons.find(l => l.courseId === courseId);
        if(!lessons){
            throw new NotFoundException;
        }
        return lessons;
    }

    @Delete("/lessons/:id")
    public deleteLesson(@Param("id", ParseIntPipe) id : number){
        const lesson = this.lessons.find(l => l.id === id);
        if(!lesson){
            throw new NotFoundException;
        }
        return { message : "deleted successfully"};
    }

    

}