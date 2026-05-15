import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentService {
  private students = [];

  create(createStudentDto: CreateStudentDto) {
    const student = {
      id: Date.now(),
      ...createStudentDto,
    };

    this.students.push(student);

    return {
      message: 'Student created successfully',
      data: student,
    };
  }

  findAll() {
    return this.students;
  }

  findOne(id: number) {
    const student = this.students.find((student) => student.id === id);

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    return student;
  }

  update(id: number, updateStudentDto: UpdateStudentDto) {
    const student = this.findOne(id);

    Object.assign(student, updateStudentDto);

    return {
      message: 'Student updated successfully',
      data: student,
    };
  }

  remove(id: number) {
    const index = this.students.findIndex((student) => student.id === id);

    if (index === -1) {
      throw new NotFoundException('Student not found');
    }

    const deletedStudent = this.students[index];

    this.students.splice(index, 1);

    return {
      message: 'Student deleted successfully',
      data: deletedStudent,
    };
  }
}
