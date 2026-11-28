import { gql } from "@apollo/client";

export const GET_CLASSROOMS = gql`
  query GetClassrooms(
    $roomName: String
    $roomNo: String
    $teacherName: String
    $skip: Int!
    $take: Int!
  ) {
    classrooms(
      roomName: $roomName
      roomNo: $roomNo
      teacherName: $teacherName
      skip: $skip
      take: $take
    ) {
      id
      roomName
      roomNo
      academicYear
      gradeLevel {
        id
        code
        name
        fullName
      }
      teacher {
        id
        firstName
        lastName
        teacherCode
      }
    }
  }
`;

export const GET_CLASSROOM_STUDENTS = gql`
  query GetClassroomStudents($classroomId: Int!) {
    classroom(classroomId: $classroomId) {
      id
      academicYear
      addedAt
      student {
        id
        studentCode
        firstName
        lastName
        prefix {
          name
        }
        gender {
          name
        }
      }
    }
  }
`;

export const GET_TEACHERS = gql`
  query getTeachers {
    teachers {
      id
      prefix {
        id
        name
      }
      firstName
      lastName
    }
  }
`;

export const CREATE_CLASSROOM = gql`
  mutation CreateClassroom($createClassroomInput: CreateClassroomInput!) {
    createClassroom(createClassroomInput: $createClassroomInput) {
      id
    }
  }
`;

export const UPDATE_CLASSROOM = gql`
  mutation UpdateClassroom($updateClassroomInput: UpdateClassroomInput!) {
    updateClassroom(updateClassroomInput: $updateClassroomInput) {
      id
    }
  }
`;

export const REMOVE_CLASSROOM = gql`
  mutation RemoveClassroom($id: Int!) {
    removeClassroom(id: $id)
  }
`;

export const ADD_STUDENT_TO_CLASSROOM = gql`
  mutation AddStudentToClassroom(
    $academicYear: Int!
    $classroomId: Int!
    $studentId: Int!
  ) {
    addedStudent(
      academicYear: $academicYear
      classroomId: $classroomId
      studentId: $studentId
    ) {
      id
    }
  }
`;

export const REMOVE_STUDENT_FROM_CLASSROOM = gql`
  mutation RemoveStudentFromClassroom($id: Int!) {
    removeClassRoomStudent(id: $id)
  }
`;
