import { useState } from "react";
import { useMutation, useQuery } from "@apollo/client/react";
import {
  Button,
  Card,
  Col,
  DatePicker,
  Form,
  Input,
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
import dayjs from "dayjs";

import {
  GET_STUDENTS,
  CREATE_STUDENT,
  UPDATE_STUDENT,
  REMOVE_STUDENT,
  GET_GRADE_LEVELS,
  GET_GENDERS,
  GET_PREFIXS,
} from "../../graphql/student";
import PageHeader from "../../components/PageHeader";
import { getPaginationConfig, PAGE_SIZE } from "../shared";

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

interface StudentFormValues {
  studentCode: number;
  firstName: string;
  lastName: string;
  birthDate: dayjs.Dayjs;
  prefixID: number;
  genderId: number;
  gradeLevelID: number;
}

interface GradeLevel {
  id: string;
  fullName: string;
  code: string;
}

interface Prefixs {
  id: string;
  name: string;
}

interface Gender {
  id: string;
  name: string;
}

export default function StudentPage() {
  const [searchForm] = Form.useForm();
  const [studentForm] = Form.useForm<StudentFormValues>();
  const [skip, setSkip] = useState(0);
  const [filters, setFilters] = useState<{
    name?: string;
    gradeLevelId?: number;
    studentCode?: number;
  }>({});

  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const { data, loading, error, refetch } = useQuery<{
    students: Student[];
  }>(GET_STUDENTS, {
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

  const { data: prefixData, loading: prefixLoading } = useQuery<{
    prefixs: Prefixs[];
  }>(GET_PREFIXS);

  const { data: genderData, loading: genderLoading } = useQuery<{
    genders: Gender[];
  }>(GET_GENDERS);

  const [createStudent, { loading: creating }] = useMutation(CREATE_STUDENT);

  const [updateStudent, { loading: updating }] = useMutation(UPDATE_STUDENT);

  const [removeStudent] = useMutation(REMOVE_STUDENT);

  const students = data?.students ?? [];

  const openCreateModal = () => {
    setEditingStudent(null);
    studentForm.resetFields();
    setModalOpen(true);
  };

  const openEditModal = (student: Student) => {
    setEditingStudent(student);

    studentForm.setFieldsValue({
      studentCode: student.studentCode,
      firstName: student.firstName,
      lastName: student.lastName,
      birthDate: dayjs(student.birthDate),
      prefixID: Number(student.prefix.id),
      genderId: Number(student.gender.id),
      gradeLevelID: Number(student.gradeLevel.id),
    });

    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingStudent(null);
    studentForm.resetFields();
  };

  const handleSubmit = async (values: StudentFormValues) => {
    try {
      const input = {
        ...values,
        birthDate: values.birthDate.toISOString(),
      };

      if (editingStudent) {
        await updateStudent({
          variables: {
            updateStudentInput: {
              id: Number(editingStudent.id),
              ...input,
            },
          },
        });

        message.success("Student updated successfully");
      } else {
        await createStudent({
          variables: {
            createStudentInput: input,
          },
        });

        message.success("Student created successfully");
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
      await removeStudent({
        variables: { id: Number(id) },
      });

      message.success("Student deleted successfully");
      await refetch();
    } catch (err) {
      message.error(err instanceof Error ? err.message : "Delete failed");
    }
  };

  const columns: ColumnsType<Student> = [
    {
      title: "Student Code",
      dataIndex: "studentCode",
      key: "studentCode",
      width: 130,
    },
    {
      title: "Name",
      key: "name",
      render: (_, record) =>
        `${record.prefix.name} ${record.firstName} ${record.lastName}`,
    },
    {
      title: "Gender",
      dataIndex: ["gender", "name"],
      key: "gender",
      width: 110,
    },
    {
      title: "Grade Level",
      dataIndex: ["gradeLevel", "fullName"],
      key: "gradeLevel",
      width: 160,
    },
    {
      title: "Birth Date",
      dataIndex: "birthDate",
      key: "birthDate",
      width: 130,
      render: (value: string) => dayjs(value).format("DD/MM/YYYY"),
    },
    {
      title: "Actions",
      key: "actions",
      width: 150,
      render: (_, record) => (
        <Space>
          <Button type="link" onClick={() => openEditModal(record)}>
            Edit
          </Button>

          <Popconfirm
            title="Delete this student?"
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
        title="Students"
        description="Manage student records"
        actionLabel="Add Student"
        onAction={openCreateModal}
      />

      <Card>
        <Form
          form={searchForm}
          layout="vertical"
          onFinish={(values) => {
            setSkip(0);
            setFilters({
              name: values.name || undefined,
              gradeLevelId: values.gradeLevelId || undefined,
              studentCode: values.studentCode
                ? Number(values.studentCode)
                : undefined,
            });
          }}
        >
          <Row gutter={16} align="bottom">
            <Col xs={24} md={9}>
              <Form.Item name="name" label="Student Name">
                <Input placeholder="Search by first or last name" allowClear />
              </Form.Item>
            </Col>

            <Col xs={24} md={6}>
              <Form.Item name="studentCode" label="Student Code">
                <Input placeholder="Student code" allowClear />
              </Form.Item>
            </Col>

            <Col xs={24} md={5}>
              <Form.Item name="gradeLevelId" label="Grade Level">
                <Select
                  loading={gradeLevelLoading}
                  placeholder="Select grade level"
                  options={gradeLevelData?.gradeLevels?.map((grade: any) => ({
                    label: `${grade.fullName}`,
                    value: Number(grade.id),
                  }))}
                />
              </Form.Item>
            </Col>

            <Col xs={24} md={4}>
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

        <Table<Student>
          rowKey="id"
          columns={columns}
          dataSource={students}
          loading={loading}
          scroll={{ x: 850 }}
          rowHoverable={false}
          pagination={getPaginationConfig(
            skip,
            students.length,
            (page) => setSkip((page - 1) * PAGE_SIZE),
          )}
        />
      </Card>

      <Modal
        title={editingStudent ? "Edit Student" : "Add Student"}
        open={modalOpen}
        onCancel={closeModal}
        onOk={() => studentForm.submit()}
        confirmLoading={creating || updating}
        destroyOnHidden
        width={600}
      >
        <Form form={studentForm} layout="vertical" onFinish={handleSubmit}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="studentCode"
                label="Student Code"
                rules={[{ required: true, message: "Required" }]}
              >
                <Input type="number" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="prefixID"
                label="Prefix"
                rules={[{ required: true, message: "Required" }]}
              >
                <Select
                  loading={prefixLoading}
                  options={prefixData?.prefixs?.map((prefix: any) => ({
                    label: `${prefix.name}`,
                    value: Number(prefix.id),
                  }))}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="firstName"
                label="First Name"
                rules={[{ required: true, message: "Required" }]}
              >
                <Input />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="lastName"
                label="Last Name"
                rules={[{ required: true, message: "Required" }]}
              >
                <Input />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="genderId"
                label="Gender"
                rules={[{ required: true, message: "Required" }]}
              >
                <Select
                  loading={genderLoading}
                  options={genderData?.genders?.map((gender: any) => ({
                    label: `${gender.name}`,
                    value: Number(gender.id),
                  }))}
                />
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
              <Form.Item
                name="birthDate"
                label="Birth Date"
                rules={[{ required: true, message: "Required" }]}
              >
                <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </Space>
  );
}
