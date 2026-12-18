import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateCourseDto } from "./dtos/Create-Course-Dto.js";
import { updateCourseDto } from "./dtos/Update-Course-Dto.js";


@Injectable()
export class CoursesService {
    private courses :CreateCourseDto [] = []

    public createNewCourse(body:CreateCourseDto){
        const course = {
            ...body, 
            id: this.courses.length +1
        }; 
        this.courses.push(course);
        return course;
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
        Object.assign(course,body);
        return { message : "updated sucessfu;y"};
    }

    public getCourseByTitle(search : string ){
        const term = search.trim().toLowerCase();
        const course = this.courses.filter(c => c.title.toLowerCase().includes(term));
        if(!course){
            throw new NotFoundException;
        }
        return course;
    }
}