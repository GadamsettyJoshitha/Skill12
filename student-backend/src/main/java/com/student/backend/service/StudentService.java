package com.student.backend.service;

import com.student.backend.model.Student;

import java.util.List;
import java.util.Optional;

public interface StudentService {

    Student addStudent(Student student);

    List<Student> getAllStudents();

    Optional<Student> updateStudent(Long id, Student student);

    boolean deleteStudent(Long id);
}
