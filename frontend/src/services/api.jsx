import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000';

export const getStudents = async () => {
    try {
        const response = await axios.get(`${API_URL}/hocvien/`);
        return response.data;
    } catch (error) {
        console.error("Lỗi lấy danh sách:", error);
        return [];
    }
};

export const addStudent = async (studentData) => {
    try {
        const response = await axios.post(`${API_URL}/hocvien/`, studentData);
        return response.data;
    } catch (error) {
        console.error("Lỗi thêm mới:", error);
        throw error;
    }
};

export const getSubjects = async () => {
    try {
        const response = await axios.get(`${API_URL}/hocphan/`);
        return response.data;
    } catch (error) {
        console.error("Lỗi lấy danh sách môn:", error);
        return [];
    }
};

export const addSubject = async (subjectData) => {
    try {
        const response = await axios.post(`${API_URL}/hocphan/`, subjectData);
        return response.data;
    } catch (error) {
        console.error("Lỗi thêm môn:", error);
        throw error;
    }
};

export const getSchedules = async () => {
    try {
        const response = await axios.get(`${API_URL}/lichthi/`);
        return response.data;
    } catch (error) {
        console.error("Lỗi lấy lịch thi:", error);
        return [];
    }
};

export const addSchedule = async (scheduleData) => {
    try {
        const response = await axios.post(`${API_URL}/lichthi/`, scheduleData);
        return response.data;
    } catch (error) {
        console.error("Lỗi thêm lịch thi:", error);
        throw error;
    }
};


// --- MỚI THÊM: QUẢN LÝ ĐIỂM SỐ ---
export const getScores = async () => {
    try {
        const response = await axios.get(`${API_URL}/diem/`);
        return response.data;
    } catch (error) {
        console.error("Lỗi lấy bảng điểm:", error);
        return [];
    }
};

export const addScore = async (scoreData) => {
    try {
        const response = await axios.post(`${API_URL}/diem/`, scoreData);
        return response.data;
    } catch (error) {
        console.error("Lỗi nhập điểm:", error);
        throw error;
    }
};