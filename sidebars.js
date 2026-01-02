// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.

 @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  // Manual sidebar structure for our robotics lab content
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      items: ['overview'],
    },
    {
      type: 'category',
      label: 'Module 1: The Robotic Nervous System (ROS 2)',
      items: [
        'Module 1/nodes_topics_services',
        'Module 1/bridging_agents_ros',
        'Module 1/urdf_humanoids',
      ],
    },
    {
      type: 'category',
      label: 'Module 2: The Digital Twin (Gazebo & Unity)',
      items: [
        'Module 2/gazebo_physics',
        'Module 2/unity_rendering',
        'Module 2/sensor_simulation',
      ],
    },
    {
      type: 'category',
      label: 'Module 3: The AI-Robot Brain (NVIDIA Isaac™)',
      items: [
        'Module 3/isaac_sim',
        'Module 3/isaac_ros',
        'Module 3/nav2_humanoid',
      ],
    },
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action (VLA)',
      items: [
        'Module 4/voice_to_action',
        'Module 4/cognitive_planning',
        'Module 4/capstone_project',
      ],
    },
  ],
};

export default sidebars;
