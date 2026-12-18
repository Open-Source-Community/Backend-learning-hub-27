import { Body, Controller, Get, NotFoundException, Param, ParseIntPipe, Patch, Post, Query } from "@nestjs/common";
import { CreateCourseDto } from "./dtos/Create-Course-Dto.js";
import { updateCourseDto } from "./dtos/Update-Course-Dto.js";
import { CoursesService } from "./courses.service.js";

@Controller("/courses")
export class CoursesController {
    constructor(private readonly courseservice : CoursesService) {}

    @Post()
    public createCourse(@Body() body:CreateCourseDto){
        this.courseservice.createNewCourse(body);
        return { message : "created sucessfully"};
    }

    @Get('/:id')
    public getCourse(@Param("id", ParseIntPipe) id :number){
        return this.courseservice.getCourseById(id);
    }

    @Patch("/:id")
    public updateCourse(@Param("id" , ParseIntPipe) id:number, @Body() body : updateCourseDto){
        return this.courseservice.updateCourse(id, body);
    }

    @Get()
    public getCourseByTitle(@Query('search') search : string ){
        return this.courseservice.getCourseByTitle(search);
    }

}