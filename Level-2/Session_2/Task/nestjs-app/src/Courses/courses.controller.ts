import { Body, Controller, Get, NotFoundException, Param, ParseIntPipe, Patch, Post, Query } from "@nestjs/common";
import { CreateCourseDto } from "./dtos/Create-Course-Dto.js";
import { updateCourseDto } from "./dtos/Update-Course-Dto.js";

@Controller("/courses")
export class CoursesController {
    private courses :CreateCourseDto [] = []

    @Post()
    public createCourse(@Body() body:CreateCourseDto){
        this.courses.push(body);
        return { message : "created sucessfu;y"};
    }

    @Get('/:id')
    public getCourse(@Param("id", ParseIntPipe) id :number){
        const course = this.courses.find(c => c.id === id);
        if(!course){
            throw new NotFoundException;
        }
        return course;
    }

    @Patch("/:id")
    public updateCourse(@Param("id" , ParseIntPipe) id:number, @Body() body : updateCourseDto){
        const course = this.courses.find(c => c.id === id);
        if(!course){
            throw new NotFoundException;
        }
        console.log(body);
        return { message : "updated sucessfu;y"};
    }

    @Get()
    public getCourseByTitle(@Query('search') search : string ){
        const course = this.courses.find(t => t.title === search);
        if(!course){
            throw new NotFoundException;
        }
        return course;
    }

}