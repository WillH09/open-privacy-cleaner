"use client";

import React, { useState, useEffect } from 'react';
import { Card, Button, Form, Input, message, Modal, Row, Col, Tag, Typography, Space } from 'antd';
import { SearchOutlined, DownloadOutlined } from '@ant-design/icons';

const { Title } = Typography;

const Dashboard = () => {
    const [form] = Form.useForm();
    const [brokers, setBrokers] = useState([]);
    const [visible, setVisible] = useState(false);
    const [currentBroker, setCurrentBroker] = useState(null);

    const onFinish = (values) => {
        localStorage.setItem('userProfile', JSON.stringify(values));
        message.success('Profile saved!');
    };

    const loadBrokers = async () => {
        try {
            const res = await fetch('/api/brokers');
            const data = await res.json();
            if (Array.isArray(data)) {
                setBrokers(data);
            } else {
                message.error('Failed to load brokers');
            }
        } catch (error) {
            message.error('Failed to load brokers');
        }
    };

    const handleOptOut = async (brokerId) => {
        const userProfile = JSON.parse(localStorage.getItem('userProfile')) || {};
        const response = await fetch('/api/optout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...userProfile, brokerId }),
        });
        const result = await response.json();
        if (result.success) {
            message.success(`Removal sequence initiated for ${brokerId}!`);
            const updatedBrokers = brokers.map(broker => {
                if (broker.id === brokerId) {
                    return { ...broker, status: 'In Progress' };
                }
                return broker;
            });
            setBrokers(updatedBrokers);
        } else {
            message.error(`Error: ${result.error}`);
        }
    };

    const handleScanExposure = () => {
        const profile = form.getFieldsValue();
        if (!profile.firstName || !profile.lastName) {
            message.warning('Please enter at least a First Name and Last Name to run an exposure scan.');
            return;
        }

        const query = encodeURIComponent(`"${profile.firstName} ${profile.lastName}" "${profile.city || ''}"`);
        const searchUrl = `https://www.google.com/search?q=${query}+site:whitepages.com+OR+site:fastpeoplesearch.com+OR+site:radaris.com+OR+site:thatsthem.com`;
        window.open(searchUrl, '_blank');
    };

    const handleExportProfile = () => {
        const data = localStorage.getItem('userProfile');
        if (!data) {
            message.warning('No profile data to export.');
            return;
        }
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'privacy_profile_backup.json';
        a.click();
        URL.revokeObjectURL(url);
    };

    useEffect(() => {
        loadBrokers();
        const savedProfile = localStorage.getItem('userProfile');
        if (savedProfile) {
            try {
                form.setFieldsValue(JSON.parse(savedProfile));
            } catch (e) {
                console.error('Error parsing saved profile', e);
            }
        }
    }, [form]);

    return (
        <div style={{ padding: '20px' }}>
            <Card title="Open Privacy Cleaner" style={{ marginBottom: '20px' }}>
                <Row justify="space-between" align="middle">
                    <Col>
                        <Tag color="green">100% Local & Private</Tag>
                    </Col>
                    <Col>
                        <Space>
                            <Button icon={<SearchOutlined />} onClick={handleScanExposure} type="default">
                                Check My Web Exposure
                            </Button>
                            <Button icon={<DownloadOutlined />} onClick={handleExportProfile}>
                                Export Backup
                            </Button>
                        </Space>
                    </Col>
                </Row>
            </Card>

            <Card title="User Profile" style={{ marginBottom: '20px' }}>
                <Form form={form} onFinish={onFinish} layout="vertical">
                    <Row gutter={16}>
                        <Col span={8}>
                            <Form.Item name="firstName" label="First Name" rules={[{ required: true }]}>
                                <Input size="large" />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item name="middleName" label="Middle Name">
                                <Input size="large" />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item name="lastName" label="Last Name" rules={[{ required: true }]}>
                                <Input size="large" />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={6}>
                            <Form.Item name="city" label="City" rules={[{ required: true }]}>
                                <Input size="large" />
                            </Form.Item>
                        </Col>
                        <Col span={6}>
                            <Form.Item name="state" label="State" rules={[{ required: true }]}>
                                <Input size="large" />
                            </Form.Item>
                        </Col>
                        <Col span={6}>
                            <Form.Item name="zipCode" label="ZIP Code">
                                <Input size="large" />
                            </Form.Item>
                        </Col>
                        <Col span={6}>
                            <Form.Item name="age" label="Age">
                                <Input size="large" />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="phone" label="Phone Number">
                                <Input size="large" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
                                <Input size="large" />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" size="large">
                            Save Profile
                        </Button>
                    </Form.Item>
                </Form>
            </Card>

            <Card title="Data Brokers" style={{ marginBottom: '20px' }}>
                <Row gutter={[16, 16]}>
                    {Array.isArray(brokers) && brokers.map((broker) => (
                        <Col key={broker.id} xs={24} sm={12} md={8} lg={6}>
                            <Card title={broker.name} style={{ marginBottom: '10px' }}>
                                <p>Type: {broker.type}</p>
                                <p>Difficulty: {broker.difficulty}</p>
                                <p>
                                    Status: <Tag color={broker.status === 'In Progress' ? 'blue' : 'orange'}>{broker.status || 'Pending'}</Tag>
                                </p>
                                <Button type="primary" onClick={() => handleOptOut(broker.id)} size="large" style={{ width: '100%' }}>
                                    Start Removal
                                </Button>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Card>

            <Card title="Support This Project">
                <Title level={5}>Support Open Privacy Cleaner</Title>
                <a href="https://github.com/sponsors/yourusername" target="_blank" rel="noopener noreferrer" style={{ marginRight: '15px' }}>
                    GitHub Sponsors
                </a>
                <a href="https://www.buymeacoffee.com/yourusername" target="_blank" rel="noopener noreferrer">
                    Buy Me a Coffee
                </a>
            </Card>
        </div>
    );
};

export default Dashboard;
