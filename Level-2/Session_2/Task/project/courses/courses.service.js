var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, NotFoundException } from '@nestjs/common';
let CoursesService = class CoursesService {
    courses = [
        { id: 1, title: "OOP", description: "Object Oriented Programming",
            instructor: "dr:adel", category: "Difficult", duration: 30 },
        { id: 2, title: "DB", description: "Data Base",
            instructor: "dr:dola", category: "Difficult", duration: 45 }
    ];
    create(body) {
        const new_course = {
            id: this.courses.length + 1,
            title: body.title,
            description: body.description,
            instructor: body.instructor,
            category: body.category,
            duration: body.duration
        };
        this.courses.push(new_course);
        return new_course;
    }
    get_course(id) {
        const course = this.courses.find(course => course.id === parseInt(id));
        if (!course)
            throw new NotFoundException("Course not FOund");
        return course;
    }
    get_course_by_title(title) {
        if (!title) {
            return this.courses;
        }
        return this.courses.filter((course) => course.title.toLowerCase().includes(title.toLowerCase()));
    }
    update_course(id, body) {
        const course = this.get_course(id);
        if (body.title !== undefined)
            course.title = body.title;
        if (body.description !== undefined)
            course.description = body.description;
        if (body.instructor !== undefined)
            course.instructor = body.instructor;
        if (body.category !== undefined)
            course.category = body.category;
        if (body.duration !== undefined)
            course.duration = body.duration;
        return course;
    }
    delete(id) {
        const index = this.courses.findIndex(course => course.id === parseInt(id));
        if (index === -1)
            throw new NotFoundException("Course Not found");
        this.courses.splice(index, 1);
        return { message: "course deleted " };
    }
};
CoursesService = __decorate([
    Injectable()
], CoursesService);
export { CoursesService };
//# sourceMappingURL=courses.service.js.map