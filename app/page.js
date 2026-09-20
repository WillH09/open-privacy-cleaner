"use client";

import React, { useState, useEffect } from 'react';
import { Card, Button, Form, Input, message, Modal, Row, Col, Tag, Typography } from 'antd';
import { saveAs } from 'file-saver';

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
            const response = await fetch('/api/brokers');
            const data = await response.json();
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
        const userProfile = JSON.parse(localStorage.getItem('userProfile'));
        const response = await fetch('/api/optout', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ ...userProfile, brokerId }),
        });
        const result = await response.json();
        if (result.requires_manual_action) {
            message.warning('Manual action required.');
        } else {
            message.success('Opt-out successful!');
            // Update the card status badge
            const updatedBrokers = brokers.map(broker => {
                if (broker.id === brokerId) {
                    return { ...broker, status: result.status };
                }
                return broker;
            });
            setBrokers(updatedBrokers);
        }
    };

    const handleOpenGuidedSteps = (broker) => {
        setCurrentBroker(broker);
        setVisible(true);
    };

    const handleMarkAsCompleted = () => {
        setVisible(false);
        message.success('Step completed!');
    };

    useEffect(() => {
        loadBrokers();
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            <Card title="Open Privacy Cleaner" style={{ marginBottom: '20px' }}>
                <Tag color="green">100% Local & Private</Tag>
            </Card>
            <Card title="User Profile" style={{ marginBottom: '20px' }}>
                <Form form={form} onFinish={onFinish}>
                    <Form.Item name="firstName" label="First Name" rules={[{ required: true }]}>
                        <Input size="large" />
                    </Form.Item>
                    <Form.Item name="lastName" label="Last Name" rules={[{ required: true }]}>
                        <Input size="large" />
                    </Form.Item>
                    <Form.Item name="city" label="City" rules={[{ required: true }]}>
                        <Input size="large" />
                    </Form.Item>
                    <Form.Item name="state" label="State" rules={[{ required: true }]}>
                        <Input size="large" />
                    </Form.Item>
                    <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
                        <Input size="large" />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" size="large">
                            Save Profile
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
            <Card title="Brokers" style={{ marginBottom: '20px' }}>
                <Row gutter={[16, 16]}>
                    {Array.isArray(brokers) && brokers.map((broker) => (
                        <Col key={broker.id} xs={24} sm={12} md={8} lg={6}>
                            <Card title={broker.name} style={{ marginBottom: '10px' }}>
                                <p>Type: {broker.type}</p>
                                <p>Difficulty: {broker.difficulty}</p>
                                <p>Status: <Tag color={broker.difficulty === 'Easy' ? 'green' : broker.difficulty === 'Medium' ? 'orange' : 'red'}>{broker.status || 'Pending'}</Tag></p>
                                <Button type="primary" onClick={() => handleOptOut(broker.id)} size="large">
                                    Start Removal
                                </Button>
                                {broker.type === 'manual' && (
                                    <Button type="link" onClick={() => handleOpenGuidedSteps(broker)} size="large">
                                        Open Guided Steps
                                    </Button>
                                )}
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Card>
            <Card title="Support This Project" style={{ marginBottom: '20px' }}>
                <Title level={5}>Support This Project</Title>
                <a href="https://github.com/sponsors/yourusername" target="_blank" rel="noopener noreferrer">
                    GitHub Sponsors
                </a>
                <a href="https://www.buymeacoffee.com/yourusername" target="_blank" rel="noopener noreferrer">
                    Buy Me a Coffee
                </a>
            </Card>
            <Modal
                title="Guided Steps"
                visible={visible}
                onCancel={() => setVisible(false)}
                footer={[
                    <Button key="back" onClick={() => setVisible(false)}>
                        Cancel
                    </Button>,
                    <Button key="submit" type="primary" onClick={handleMarkAsCompleted}>
                        Mark as Completed
                    </Button>,
                ]}
            >
                {currentBroker && (
                    <div>
                        <ol>
                            {currentBroker.instructions?.map((step, index) => (
                                <li key={index}>{step}</li>
                            ))}
                        </ol>
                        <a href={currentBroker.optOutUrl} target="_blank" rel="noopener noreferrer">
                            Go to {currentBroker.name} Opt-Out Page
                        </a>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default Dashboard;
