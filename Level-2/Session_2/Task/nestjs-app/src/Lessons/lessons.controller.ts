import { Body, Controller, Delete, Get, NotFoundException, Param, ParseIntPipe, Post } from "@nestjs/common"; 
import { CreateLessonDto } from "./dtos/Create-Lesson-Dto.js";
import { NotFoundError } from "rxjs";
import { LessonsService } from "./lessons.service.js";

@Controller()
export class leassonsController {
    constructor(private readonly lessonsservice : LessonsService) {}
    /*
    PATCH /courses/:courseId/lessons/reorder Change the order of lessons within a course``
    */
    private lessons: CreateLessonDto []= [];

    @Post("/courses/:courseId/lessons")
    public addLesson(
        @Param("courseId", ParseIntPipe) courseId : number,
        @Body() body:CreateLessonDto){
            return this.lessonsservice.addLesson(courseId, body);
    }

    @Get("/courses/:courseId/lessons")
    public getAllLessons(@Param("courseId", ParseIntPipe) courseId : number){
        return this.lessonsservice.getAllLessons(courseId);
    }

    @Delete("/lessons/:id")
    public deleteLesson(@Param("id", ParseIntPipe) id : number){
        return this.lessonsservice.deleteLesson(id);
    }
}