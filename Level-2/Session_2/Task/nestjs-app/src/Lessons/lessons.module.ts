import { Module } from "@nestjs/common";
import { LessonsService } from "./lessons.service.js";
import { leassonsController } from "./lessons.controller.js";

@Module({
    controllers : [leassonsController],
    providers : [LessonsService]
})
export class LessonsModule {}