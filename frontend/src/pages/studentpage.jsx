import { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, DatePicker, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { getStudents, addStudent } from '../services/api';

const StudentPage = () => {
    const [students, setStudents] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form] = Form.useForm();

    // 1. Tự động lấy dữ liệu khi trang vừa mở
    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const data = await getStudents();
        setStudents(data);
    };

    // 2. Xử lý khi nhấn nút "Lưu" trên Form
    const handleOk = () => {
        form.validateFields().then(async (values) => {
            // Chuyển đổi dữ liệu cho đúng format Backend cần
            const newStudent = {
                ...values,
                NgaySinh: values.NgaySinh ? values.NgaySinh.format('YYYY-MM-DD') : null,
                TrangThai: 'DangHoc'
            };
            
            await addStudent(newStudent);
            message.success('Thêm sinh viên thành công!');
            setIsModalOpen(false);
            form.resetFields();
            loadData(); // Tải lại bảng để thấy người mới
        }).catch(info => {
            console.log('Validate Failed:', info);
        });
    };

    // 3. Cấu hình các cột cho Bảng
    const columns = [
        { title: 'Mã HV', dataIndex: 'MaHV', key: 'MaHV' },
        { title: 'Họ Tên', dataIndex: 'HoTen', key: 'HoTen' },
        { title: 'Lớp', dataIndex: 'Lop', key: 'Lop' },
        { title: 'Email', dataIndex: 'Email', key: 'Email' },
        { title: 'Trạng Thái', dataIndex: 'TrangThai', key: 'TrangThai' },
    ];

    return (
        <div style={{ padding: 20 }}>
            <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
                <h2>Danh sách Học Viên</h2>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>
                    Thêm Học Viên
                </Button>
            </div>

            <Table dataSource={students} columns={columns} rowKey="MaHV" />

            {/* Modal nhập liệu */}
            <Modal title="Thêm Học Viên Mới" open={isModalOpen} onOk={handleOk} onCancel={() => setIsModalOpen(false)}>
                <Form form={form} layout="vertical">
                    <Form.Item name="HoTen" label="Họ Tên" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="Email" label="Email" rules={[{ required: true, type: 'email' }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="Lop" label="Lớp">
                        <Input />
                    </Form.Item>
                    <Form.Item name="NgaySinh" label="Ngày Sinh">
                        <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default StudentPage;