import { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, DatePicker, TimePicker, Select, message } from 'antd';
import { CalendarOutlined, PlusOutlined } from '@ant-design/icons';
import { getSchedules, addSchedule, getSubjects } from '../services/api'; // Import đủ 3 hàm
import dayjs from 'dayjs'; // Thư viện xử lý ngày giờ của Ant Design

const ExamSchedulePage = () => {
    const [schedules, setSchedules] = useState([]);
    const [subjects, setSubjects] = useState([]); // Danh sách môn học để chọn
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form] = Form.useForm();

    // 1. Load cả Lịch thi và Danh sách Môn học khi trang mở
    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const scheduleData = await getSchedules();
        setSchedules(scheduleData);

        const subjectData = await getSubjects();
        setSubjects(subjectData);
    };

    // 2. Xử lý lưu
    const handleOk = () => {
        form.validateFields().then(async (values) => {
            // Format dữ liệu trước khi gửi về Backend
            const newSchedule = {
                ...values,
                NgayThi: values.NgayThi ? values.NgayThi.format('YYYY-MM-DD') : null,
                GioThi: values.GioThi ? values.GioThi.format('HH:mm') : null,
            };

            await addSchedule(newSchedule);
            message.success('Đã xếp lịch thi thành công!');
            setIsModalOpen(false);
            form.resetFields();
            loadData();
        }).catch(info => console.log('Validate Failed:', info));
    };

    const columns = [
        { title: 'Mã HP', dataIndex: 'MaHP', key: 'MaHP' },
        { title: 'Ngày Thi', dataIndex: 'NgayThi', key: 'NgayThi' },
        { title: 'Giờ', dataIndex: 'GioThi', key: 'GioThi' },
        { title: 'Phòng', dataIndex: 'PhongThi', key: 'PhongThi' },
        { title: 'Giám Thị', dataIndex: 'DS_GiamThi', key: 'DS_GiamThi' },
    ];

    return (
        <div style={{ padding: 20 }}>
            <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
                <h2>Quản lý Lịch Thi</h2>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>
                    Xếp Lịch Thi Mới
                </Button>
            </div>

            <Table dataSource={schedules} columns={columns} rowKey="MaThi" />

            <Modal title="Xếp Lịch Thi" open={isModalOpen} onOk={handleOk} onCancel={() => setIsModalOpen(false)}>
                <Form form={form} layout="vertical">
                    
                    {/* Dropdown chọn Môn Học */}
                    <Form.Item name="MaHP" label="Chọn Môn Học" rules={[{ required: true }]}>
                        <Select placeholder="Chọn môn thi...">
                            {subjects.map(subj => (
                                <Select.Option key={subj.MaHP} value={subj.MaHP}>
                                    {subj.MaHP} - {subj.TenHP}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <div style={{ display: 'flex', gap: '10px' }}>
                        <Form.Item name="NgayThi" label="Ngày Thi" rules={[{ required: true }]} style={{ flex: 1 }}>
                            <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
                        </Form.Item>
                        <Form.Item name="GioThi" label="Giờ Thi" rules={[{ required: true }]} style={{ flex: 1 }}>
                            <TimePicker format="HH:mm" style={{ width: '100%' }} />
                        </Form.Item>
                    </div>

                    <Form.Item name="PhongThi" label="Phòng Thi" rules={[{ required: true }]}>
                        <Input placeholder="Ví dụ: D9-401" />
                    </Form.Item>
                    <Form.Item name="DS_GiamThi" label="Danh sách Giám thị">
                        <Input.TextArea placeholder="Nhập tên các giám thị..." />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default ExamSchedulePage;