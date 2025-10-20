// src/api/request.js
import axios from 'axios';

// 创建 axios 实例
const service = axios.create({
  //baseURL: 'https://117.50.197.134:8093/api', // 接口基础路径
  baseURL: 'https://60.205.232.241:8093/api', // 接口基础路径
  //baseURL: 'http://127.0.0.1:8080', // 接口基础路径
  timeout: 60000 // 请求超时
});

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 如果有 token：config.headers['Authorization'] = 'Bearer ' + token
    return config;
  },
  error => {
    console.error('请求错误:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  response => {
    // 返回真正需要的数据
    return response.data;
  },
  error => {
    console.error('响应错误:', error);
    return Promise.reject(error);
  }
);

export default service;
