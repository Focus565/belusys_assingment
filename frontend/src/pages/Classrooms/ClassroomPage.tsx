import { useState } from "react";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client/react";
import {
  Button,
  Card,
  Col,
  Form,
  Input,
  InputNumber,
  message,
  Modal,
  Popconfirm,
  Row,
  Select,
  Space,
  Table,
  Typography,
} from "antd";
import type { ColumnsType } from "antd/es/table";

import {
  GET_CLASSROOMS,
  CREATE_CLASSROOM,
  UPDATE_CLASSROOM,
  REMOVE_CLASSROOM,
  GET_CLASSROOM_STUDENTS,
  GET_TEACHERS,
  ADD_STUDENT_TO_CLASSROOM,
  REMOVE_STUDENT_FROM_CLASSROOM,
} from "../../graphql/classroom";

import { GET_GRADE_LEVELS, GET_STUDENTS } from "../../graphql/student";
import PageHeader from "../../components/PageHeader";
import { getPaginationConfig, PAGE_SIZE } from "../shared";

interface Classroom {
  id: string;
  roomName: string;
  roomNo: string;
  academicYear: number;
  gradeLevel: {
    id: string;
    code: string;
    name: string;
    fullName: string;
  };
  teacher?: {
    id: string;
    firstName: string;
    lastName: string;
    teacherCode: string;
  } | null;
}

interface ClassroomFormValues {
  roomName: string;
  roomNo: string;
  academicYear: number;
  gradeLevelID: number;
  teacherId?: number;
}

interface ClassroomStudent {
  id: string;
  academicYear: number;
  addedAt: string;
  student: {
    id: string;
    studentCode: number;
    firstName: string;
    lastName: string;
    prefix: {
      name: string;
    };
    gender: {
      name: string;
    };
  };
}

interface Student {
  id: string;
  studentCode: number;
  firstName: string;
  lastName: string;
  birthDate: string;
  prefix: { id: string; name: string };
  gender: { id: string; name: string };
  gradeLevel: {
    id: string;
    code: string;
    name: string;
    fullName: string;
  };
}

interface GradeLevel {
  id: string;
  fullName: string;
  code: string;
}

interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
}

export default function ClassroomPage() {
  const [searchForm] = Form.useForm();
  const [classroomForm] = Form.useForm<ClassroomFormValues>();

  const [skip, setSkip] = useState(0);
  const [selectedClassroom, setSelectedClassroom] = useState<Classroom | null>(
    null,
  );
  const [filters, setFilters] = useState<{
    roomName?: string;
    roomNo?: string;
    teacherName?: string;
  }>({});

  const [modalOpen, setModalOpen] = useState(false);
  const [editingClassroom, setEditingClassroom] = useState<Classroom | null>(
    null,
  );

  const { data, loading, error, refetch } = useQuery<{
    classrooms: Classroom[];
  }>(GET_CLASSROOMS, {
    variables: {
      ...filters,
      skip,
      take: PAGE_SIZE,
    },
    notifyOnNetworkStatusChange: true,
  });

  const { data: gradeLevelData, loading: gradeLevelLoading } = useQuery<{
    gradeLevels: GradeLevel[];
  }>(GET_GRADE_LEVELS);

  const { data: teacherData, loading: teacherLoading } = useQuery<{
    teachers: Teacher[];
  }>(GET_TEACHERS);

  const [createClassroom, { loading: creating }] =
    useMutation(CREATE_CLASSROOM);

  const [updateClassroom, { loading: updating }] =
    useMutation(UPDATE_CLASSROOM);

  const [addStudent] = useMutation(ADD_STUDENT_TO_CLASSROOM);
  const [removeStudent] = useMutation(REMOVE_STUDENT_FROM_CLASSROOM);

  const [selectedStudentId, setSelectedStudentId] = useState<
    number | undefined
  >();

  const [removeClassroom] = useMutation(REMOVE_CLASSROOM);

  const classrooms = data?.classrooms ?? [];

  const openCreateModal = () => {
    setEditingClassroom(null);
    classroomForm.resetFields();
    setModalOpen(true);
  };

  const openEditModal = (classroom: Classroom) => {
    setEditingClassroom(classroom);

    classroomForm.setFieldsValue({
      roomName: classroom.roomName,
      roomNo: classroom.roomNo,
      academicYear: classroom.academicYear,
      gradeLevelID: Number(classroom.gradeLevel.id),
      teacherId: classroom.teacher ? Number(classroom.teacher.id) : undefined,
    });

    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingClassroom(null);
    classroomForm.resetFields();
  };

  const handleSubmit = async (values: ClassroomFormValues) => {
    try {
      const input = {
        ...values,
        teacherId: values.teacherId || undefined,
      };

      if (editingClassroom) {
        await updateClassroom({
          variables: {
            updateClassroomInput: {
              id: Number(editingClassroom.id),
              ...input,
            },
          },
        });

        message.success("Classroom updated successfully");
      } else {
        await createClassroom({
          variables: {
            createClassroomInput: input,
          },
        });

        message.success("Classroom created successfully");
      }

      closeModal();
      await refetch();
    } catch (err) {
      message.error(
        err instanceof Error ? err.message : "Something went wrong",
      );
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await removeClassroom({
        variables: { id: Number(id) },
      });

      message.success("Classroom deleted successfully");
      await refetch();
    } catch (err) {
      message.error(err instanceof Error ? err.message : "Delete failed");
    }
  };

  const handleAddStudent = async () => {
    if (!selectedClassroom || !selectedStudentId) return;

    try {
      await addStudent({
        variables: {
          classroomId: Number(selectedClassroom.id),
          studentId: selectedStudentId,
          academicYear: selectedClassroom.academicYear,
        },
      });

      message.success("Student added successfully");
      setSelectedStudentId(undefined);

      await getClassroomStudents({
        variables: {
          classroomId: Number(selectedClassroom.id),
        },
      });
    } catch (err) {
      message.error(
        err instanceof Error ? err.message : "Failed to add student",
      );
    }
  };

  const handleRemoveStudent = async (id: string) => {
    try {
      await removeStudent({
        variables: { id: Number(id) },
      });

      message.success("Student removed successfully");

      await getClassroomStudents({
        variables: {
          classroomId: Number(selectedClassroom?.id),
        },
      });
    } catch (err) {
      message.error(
        err instanceof Error ? err.message : "Failed to remove student",
      );
    }
  };

  const [detailOpen, setDetailOpen] = useState(false);

  const [
    getClassroomStudents,
    {
      data: classroomStudentData,
      loading: studentsLoading,
      error: studentsError,
    },
  ] = useLazyQuery<{
    classroom: ClassroomStudent[];
  }>(GET_CLASSROOM_STUDENTS, {
    fetchPolicy: "network-only",
  });

  const [getStudents, { data: studentData, loading: availableLoading }] =
    useLazyQuery<{
      students: Student[];
    }>(GET_STUDENTS);

  const openDetails = (classroom: Classroom) => {
    setSelectedClassroom(classroom);
    setDetailOpen(true);

    getClassroomStudents({
      variables: {
        classroomId: Number(classroom.id),
      },
    });

    getStudents({
      variables: {
        gradeLevelId: Number(classroom.gradeLevel.id),
        skip: 0,
        take: 100,
      },
    });
  };

  const closeDetails = () => {
    setDetailOpen(false);
  };

  const columns: ColumnsType<Classroom> = [
    {
      title: "Room No.",
      dataIndex: "roomNo",
      key: "roomNo",
      width: 120,
    },
    {
      title: "Classroom Name",
      dataIndex: "roomName",
      key: "roomName",
    },
    {
      title: "Grade Level",
      dataIndex: ["gradeLevel", "fullName"],
      key: "gradeLevel",
      width: 160,
    },
    {
      title: "Academic Year",
      dataIndex: "academicYear",
      key: "academicYear",
      width: 130,
    },
    {
      title: "Teacher",
      key: "teacher",
      render: (_, record) =>
        record.teacher
          ? `${record.teacher.firstName} ${record.teacher.lastName}`
          : "-",
    },
    {
      title: "Actions",
      key: "actions",
      width: 150,
      render: (_, record) => (
        <Space onClick={(event) => event.stopPropagation()}>
          <Button type="link" onClick={() => openEditModal(record)}>
            Edit
          </Button>
          <Popconfirm
            title="Delete this classroom?"
            description="This action cannot be undone."
            onConfirm={() => handleDelete(record.id)}
            okText="Delete"
            cancelText="Cancel"
          >
            <Button type="link" danger>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  if (error) {
    return <Typography.Text type="danger">{error.message}</Typography.Text>;
  }

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <PageHeader
        title="Classrooms"
        description="Manage classroom records"
        actionLabel="Add Classroom"
        onAction={openCreateModal}
      />

      <Card>
        <Form
          form={searchForm}
          layout="vertical"
          onFinish={(values) => {
            setSkip(0);
            setFilters({
              roomName: values.roomName || undefined,
              roomNo: values.roomNo || undefined,
              teacherName: values.teacherName || undefined,
            });
          }}
        >
          <Row gutter={16} align="bottom">
            <Col xs={24} md={8}>
              <Form.Item name="roomName" label="Classroom Name">
                <Input placeholder="Search classroom name" allowClear />
              </Form.Item>
            </Col>

            <Col xs={24} md={5}>
              <Form.Item name="roomNo" label="Room No.">
                <Input placeholder="Room number" allowClear />
              </Form.Item>
            </Col>

            <Col xs={24} md={6}>
              <Form.Item name="teacherName" label="Teacher Name">
                <Input placeholder="Search teacher" allowClear />
              </Form.Item>
            </Col>

            <Col xs={24} md={5}>
              <Form.Item>
                <Space>
                  <Button type="primary" htmlType="submit">
                    Search
                  </Button>

                  <Button
                    onClick={() => {
                      searchForm.resetFields();
                      setFilters({});
                      setSkip(0);
                    }}
                  >
                    Reset
                  </Button>
                </Space>
              </Form.Item>
            </Col>
          </Row>
        </Form>

        <Table<Classroom>
          rowKey="id"
          columns={columns}
          dataSource={classrooms}
          loading={loading}
          scroll={{ x: 1000 }}
          onRow={(record) => ({
            onClick: () => openDetails(record),
            style: { cursor: "pointer" },
          })}
          pagination={getPaginationConfig(
            skip,
            classrooms.length,
            (page) => setSkip((page - 1) * PAGE_SIZE),
          )}
        />
      </Card>

      <Modal
        title={editingClassroom ? "Edit Classroom" : "Add Classroom"}
        open={modalOpen}
        onCancel={closeModal}
        onOk={() => classroomForm.submit()}
        confirmLoading={creating || updating}
        destroyOnHidden
        width={600}
      >
        <Form form={classroomForm} layout="vertical" onFinish={handleSubmit}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="roomNo"
                label="Room No."
                rules={[{ required: true, message: "Required" }]}
              >
                <Input />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="roomName"
                label="Classroom Name"
                rules={[{ required: true, message: "Required" }]}
              >
                <Input />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="academicYear"
                label="Academic Year"
                rules={[{ required: true, message: "Required" }]}
              >
                <InputNumber style={{ width: "100%" }} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="gradeLevelID"
                label="Grade Level"
                rules={[{ required: true, message: "Required" }]}
              >
                <Select
                  loading={gradeLevelLoading}
                  options={gradeLevelData?.gradeLevels?.map((grade: any) => ({
                    label: `${grade.fullName}`,
                    value: Number(grade.id),
                  }))}
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item name="teacherId" label="Teacher (Optional)">
                <Select
                  loading={teacherLoading}
                  options={teacherData?.teachers?.map((teacher: any) => ({
                    label: `${teacher.firstName} ${teacher.lastName}`,
                    value: Number(teacher.id),
                  }))}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      <Modal
        title="Classroom Details"
        open={detailOpen}
        onCancel={closeDetails}
        footer={null}
        width={800}
      >
        {selectedClassroom && (
          <Space direction="vertical" size="large" style={{ width: "100%" }}>
            <Card size="small">
              <Row gutter={[16, 12]}>
                <Col span={12}>
                  <Typography.Text type="secondary">Room No.</Typography.Text>
                  <div>{selectedClassroom.roomNo}</div>
                </Col>

                <Col span={12}>
                  <Typography.Text type="secondary">
                    Classroom Name
                  </Typography.Text>
                  <div>{selectedClassroom.roomName}</div>
                </Col>

                <Col span={12}>
                  <Typography.Text type="secondary">
                    Grade Level
                  </Typography.Text>
                  <div>{selectedClassroom.gradeLevel.fullName}</div>
                </Col>

                <Col span={12}>
                  <Typography.Text type="secondary">
                    Academic Year
                  </Typography.Text>
                  <div>{selectedClassroom.academicYear}</div>
                </Col>

                <Col span={24}>
                  <Typography.Text type="secondary">Teacher</Typography.Text>
                  <div>
                    {selectedClassroom.teacher
                      ? `${selectedClassroom.teacher.firstName} ${selectedClassroom.teacher.lastName}`
                      : "-"}
                  </div>
                </Col>
              </Row>
            </Card>

            <div>
              <Typography.Title level={5}>Students</Typography.Title>
              <Space style={{ marginBottom: 16 }} wrap>
                <Select
                  showSearch
                  placeholder="Select a student"
                  style={{ width: 300 }}
                  loading={availableLoading}
                  value={selectedStudentId}
                  onChange={setSelectedStudentId}
                  optionFilterProp="label"
                  options={studentData?.students
                    .filter(
                      (student) =>
                        !classroomStudentData?.classroom?.some(
                          (item) =>
                            Number(item.student.id) === Number(student.id),
                        ),
                    )
                    .map((student) => ({
                      label: `${student.studentCode} - ${student.prefix.name} ${student.firstName} ${student.lastName}`,
                      value: Number(student.id),
                    }))}
                />

                <Button
                  type="primary"
                  disabled={!selectedStudentId}
                  onClick={handleAddStudent}
                >
                  Add Student
                </Button>
              </Space>
              {studentsError && (
                <Typography.Text type="danger">
                  {studentsError.message}
                </Typography.Text>
              )}

              <Table<ClassroomStudent>
                rowKey="id"
                loading={studentsLoading}
                dataSource={classroomStudentData?.classroom ?? []}
                pagination={{ pageSize: 5 }}
                scroll={{ x: 500 }}
                columns={[
                  {
                    title: "Student Code",
                    dataIndex: ["student", "studentCode"],
                    key: "studentCode",
                  },
                  {
                    title: "Name",
                    key: "name",
                    render: (_, record) =>
                      `${record.student.prefix.name} ${record.student.firstName} ${record.student.lastName}`,
                  },
                  {
                    title: "Gender",
                    dataIndex: ["student", "gender", "name"],
                    key: "gender",
                  },
                  {
                    title: "Actions",
                    key: "actions",
                    render: (_, record) => (
                      <Popconfirm
                        title="Remove this student from classroom?"
                        onConfirm={() => handleRemoveStudent(record.id)}
                      >
                        <Button danger type="link">
                          Remove
                        </Button>
                      </Popconfirm>
                    ),
                  },
                ]}
              />
            </div>
          </Space>
        )}
      </Modal>
    </Space>
  );
}
