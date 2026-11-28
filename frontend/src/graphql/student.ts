import { gql } from "@apollo/client";

export const GET_STUDENTS = gql`
  query GetStudents(
    $name: String
    $gradeLevelId: Int
    $studentCode: Int
    $skip: Int!
    $take: Int!
  ) {
    students(
      name: $name
      gradeLevelId: $gradeLevelId
      studentCode: $studentCode
      skip: $skip
      take: $take
    ) {
      id
      studentCode
      firstName
      lastName
      birthDate
      prefix {
        id
        name
      }
      gender {
        id
        name
      }
      gradeLevel {
        id
        code
        name
        fullName
      }
    }
  }
`;

export const GET_GRADE_LEVELS = gql`
  query getGradeLevels {
    gradeLevels {
      id
      fullName
      code
    }
  }
`;

export const GET_PREFIXS = gql`
  query getPrefixs {
    prefixs {
      id
      name
    }
  }
`;

export const GET_GENDERS = gql`
  query getGenders {
    genders {
      id
      name
    }
  }
`;

export const CREATE_STUDENT = gql`
  mutation CreateStudent($createStudentInput: CreateStudentInput!) {
    createStudent(createStudentInput: $createStudentInput) {
      id
    }
  }
`;

export const UPDATE_STUDENT = gql`
  mutation UpdateStudent($updateStudentInput: UpdateStudentInput!) {
    updateStudent(updateStudentInput: $updateStudentInput) {
      id
    }
  }
`;

export const REMOVE_STUDENT = gql`
  mutation RemoveStudent($id: Int!) {
    removeStudent(id: $id)
  }
`;
