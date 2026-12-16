import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateCourseDto } from "./dtos/Create-Course-Dto.js";
import { updateCourseDto } from "./dtos/Update-Course-Dto.js";


@Injectable()
export class CoursesService {
    private courses :CreateCourseDto [] = []

    public createNewCourse(body:CreateCourseDto){
        this.courses.push(body);
    }

    public getCourseById(id :number){
        const course = this.courses.find(c => c.id === id);
        if(!course){
            throw new NotFoundException;
        }
        return course;
    }

    public updateCourse(id:number, body : updateCourseDto){
        const course = this.courses.find(c => c.id === id);
        if(!course){
            throw new NotFoundException;
        }
        console.log(body);
        return { message : "updated sucessfu;y"};
    }

    public getCourseByTitle(search : string ){
        const course = this.courses.find(t => t.title === search);
        if(!course){
            throw new NotFoundException;
        }
        return course;
    }
}