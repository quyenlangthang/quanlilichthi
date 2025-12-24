import { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, InputNumber, Select, Input, message, Tag } from 'antd';
import { EditOutlined, PlusOutlined } from '@ant-design/icons';
import { getScores, addScore, getStudents, getSchedules } from '../services/api';

const ScorePage = () => {
    const [scores, setScores] = useState([]);
    const [students, setStudents] = useState([]);
    const [schedules, setSchedules] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form] = Form.useForm();

    // Load tất cả dữ liệu cần thiết
    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const [scoreData, studentData, scheduleData] = await Promise.all([
            getScores(),
            getStudents(),
            getSchedules()
        ]);
        setScores(scoreData);
        setStudents(studentData);
        setSchedules(scheduleData);
    };

    const handleOk = () => {
        form.validateFields().then(async (values) => {
            await addScore(values);
            message.success('Đã nhập điểm thành công!');
            setIsModalOpen(false);
            form.resetFields();
            loadData();
        }).catch(info => console.log('Validate Failed:', info));
    };

    const columns = [
        { 
            title: 'Sinh Viên', 
            key: 'TenHV',
            render: (text, record) => record.hoc_vien ? record.hoc_vien.HoTen : 'N/A' 
        },
        { 
            title: 'Môn Thi', 
            key: 'TenMon',
            render: (text, record) => record.lich_thi ? `Mã thi ${record.lich_thi.MaThi}` : 'N/A'
        },
        { 
            title: 'Điểm Số', 
            dataIndex: 'DiemSo', 
            key: 'DiemSo',
            render: (diem) => (
                <Tag color={diem >= 5 ? 'green' : 'red'}>
                    {diem}
                </Tag>
            )
        },
        { title: 'Ghi Chú', dataIndex: 'GhiChu', key: 'GhiChu' },
    ];

    return (
        <div style={{ padding: 20 }}>
            <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
                <h2>Quản lý Kết Quả Thi</h2>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>
                    Nhập Điểm Mới
                </Button>
            </div>

            <Table dataSource={scores} columns={columns} rowKey="MaKQ" />

            <Modal title="Nhập Điểm Thi" open={isModalOpen} onOk={handleOk} onCancel={() => setIsModalOpen(false)}>
                <Form form={form} layout="vertical">
                    
                    <Form.Item name="MaHV" label="Chọn Sinh Viên" rules={[{ required: true }]}>
                        <Select placeholder="Tìm sinh viên..." showSearch optionFilterProp="children">
                            {students.map(st => (
                                <Select.Option key={st.MaHV} value={st.MaHV}>
                                    {st.MaHV} - {st.HoTen}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item name="MaThi" label="Chọn Lịch Thi" rules={[{ required: true }]}>
                        <Select placeholder="Chọn môn thi...">
                            {schedules.map(sch => (
                                <Select.Option key={sch.MaThi} value={sch.MaThi}>
                                    Mã: {sch.MaThi} - Môn: {sch.MaHP} (Ngày: {sch.NgayThi})
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <div style={{ display: 'flex', gap: '10px' }}>
                        <Form.Item name="DiemSo" label="Điểm Số" rules={[{ required: true }]} style={{ flex: 1 }}>
                            <InputNumber min={0} max={10} step={0.1} style={{ width: '100%' }} />
                        </Form.Item>
                        <Form.Item name="GhiChu" label="Ghi Chú" style={{ flex: 2 }}>
                            <Input />
                        </Form.Item>
                    </div>

                </Form>
            </Modal>
        </div>
    );
};

export default ScorePage;