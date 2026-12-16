export class UpdateLessonDto {
    id: number;
    title?: string;
    content?: string;
    order?: number;
    courseId?: number;
}