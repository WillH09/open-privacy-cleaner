"use client";

import React, { useState } from 'react';
import { Card, Button, Form, Input, message } from 'antd';
import { saveAs } from 'file-saver';

const Dashboard = () => {
    const [form] = Form.useForm();
    const [brokers, setBrokers] = useState([]);

    const onFinish = (values) => {
        localStorage.setItem('userProfile', JSON.stringify(values));
        message.success('Profile saved!');
    };

    const loadBrokers = async () => {
        const response = await fetch('/api/brokers');
        const data = await response.json();
        setBrokers(data);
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
        }
    };

    React.useEffect(() => {
        loadBrokers();
    }, []);

    return (
        <div style={{ padding: '20px' }}>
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
                {brokers.map((broker) => (
                    <Card key={broker.id} title={broker.name} style={{ marginBottom: '10px' }}>
                        <p>Type: {broker.type}</p>
                        <p>Difficulty: {broker.difficulty}</p>
                        <p>Instructions: {broker.instructions}</p>
                        <Button type="primary" onClick={() => handleOptOut(broker.id)} size="large">
                            Opt Out
                        </Button>
                    </Card>
                ))}
            </Card>
            <Card title="Support This Project" style={{ marginBottom: '20px' }}>
                <a href="https://github.com/sponsors/yourusername" target="_blank" rel="noopener noreferrer">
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
