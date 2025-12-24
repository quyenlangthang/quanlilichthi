import { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, message } from 'antd';
import { PlusOutlined, BookOutlined } from '@ant-design/icons';
import { getSubjects, addSubject } from '../services/api'; // Import hàm mới

const SubjectPage = () => {
    const [subjects, setSubjects] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form] = Form.useForm();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const data = await getSubjects();
        setSubjects(data);
    };

    const handleOk = () => {
        form.validateFields().then(async (values) => {
            await addSubject(values);
            message.success('Thêm học phần thành công!');
            setIsModalOpen(false);
            form.resetFields();
            loadData();
        }).catch(info => console.log('Validate Failed:', info));
    };

    // Cấu hình cột hiển thị theo Từ điển dữ liệu (Trang 18)
    const columns = [
        { title: 'Mã HP', dataIndex: 'MaHP', key: 'MaHP' },
        { title: 'Tên Học Phần', dataIndex: 'TenHP', key: 'TenHP' },
        { title: 'Số Tín Chỉ', dataIndex: 'SoTinChi', key: 'SoTinChi' },
        { title: 'Khoa Phụ Trách', dataIndex: 'KhoaPhuTrach', key: 'KhoaPhuTrach' },
    ];

    return (
        <div style={{ padding: 20 }}>
            <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
                <h2>Quản lý Học Phần</h2>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>
                    Thêm Học Phần
                </Button>
            </div>

            <Table dataSource={subjects} columns={columns} rowKey="MaHP" />

            <Modal title="Thêm Học Phần Mới" open={isModalOpen} onOk={handleOk} onCancel={() => setIsModalOpen(false)}>
                <Form form={form} layout="vertical">
                    <Form.Item name="MaHP" label="Mã HP" rules={[{ required: true }]}>
                        <Input placeholder="VD: ET3260" />
                    </Form.Item>
                    <Form.Item name="TenHP" label="Tên Học Phần" rules={[{ required: true }]}>
                        <Input placeholder="VD: Kỹ thuật phần mềm ứng dụng" />
                    </Form.Item>
                    <Form.Item name="SoTinChi" label="Số Tín Chỉ" rules={[{ required: true }]}>
                        <InputNumber min={1} max={10} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="KhoaPhuTrach" label="Khoa Phụ Trách">
                        <Input />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default SubjectPage;