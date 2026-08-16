<div align="center">

# 🚁 ARC — Aerial Robotics Club

### Autonomous Aerial Systems, Embedded Avionics Architecture & Edge Computer Vision Mission Suite

**ARC (Aerial Robotics Club)** is an enterprise-grade, student-led aerospace and robotics research platform dedicated to engineering next-generation unmanned aerial vehicles (UAVs), visual odometry navigation systems, and mission-critical robotic payloads. ARC integrates ROS/ROS 2 flight stacks, custom PCB hardware, and edge-accelerated deep learning to solve complex aerial challenges across GPS-denied environments, search-and-rescue operations, and hybrid VTOL aerodynamics.

<p align="center">
  <img src="https://img.shields.io/badge/ROS_2-Humble-22314E?style=for-the-badge&logo=ros&logoColor=white" alt="ROS 2" />
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/Embedded_C-00599C?style=for-the-badge&logo=c&logoColor=white" alt="Embedded C" />
  <img src="https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white" alt="PyTorch" />
  <img src="https://img.shields.io/badge/OpenCV-5C3EE8?style=for-the-badge&logo=opencv&logoColor=white" alt="OpenCV" />
  <img src="https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white" alt="TensorFlow" />
  <img src="https://img.shields.io/badge/Gazebo-SITL-000000?style=for-the-badge&logo=gazebo&logoColor=white" alt="Gazebo" />
</p>

<p align="center">
  <a href="https://github.com/shreeharsh-patil/ARC/stargazers"><img alt="Stars" src="https://badgen.net/github/stars/shreeharsh-patil/ARC?color=22314E&icon=github"></a>
  <a href="https://github.com/shreeharsh-patil/ARC/issues"><img alt="Issues" src="https://badgen.net/github/issues/shreeharsh-patil/ARC?color=22314E&icon=github"></a>
  <a href="LICENSE"><img alt="License" src="https://badgen.net/badge/license/MIT/22314E"></a>
</p>

</div>

---

## 🏛️ System Architecture & Autonomous Flight Topology

Deploying autonomous UAVs in complex environments requires tight synchronization between physical flight controllers, low-latency perception models, and real-time path planning nodes.

ARC employs a **Distributed ROS 2 Middleware Topology**. High-rate sensor telemetry (IMU, optical flow, LiDAR) is processed by onboard flight controllers and routed over MAVLink/Micro-XRCE-DDS to edge computing modules. Edge processors execute real-time object detection, visual-inertial odometry (VIO), and local obstacle avoidance before outputting attitude and velocity targets.

```mermaid
graph TD
    subgraph Onboard Sensor & Perception Bus
        A1["📷 Monocular / Stereo Cameras <br><i>(Raw RGB Video Feed)</i>"]
        A2["🧭 IMU & Optical Flow Array <br><i>(High-Rate Telemetry)</i>"]
        A3["📡 Telemetry & Rangefinder Node"]
    end

    subgraph Edge Perception & Intelligence Layer
        B1["🧠 Vision & Detection Engine <br><i>(YOLO / OpenCV / PyTorch)</i>"]
        B2["📍 Visual SLAM & VIO Pipeline <br><i>(GPS-Denied Navigation)</i>"]
        B3["🎯 Mission Planner Node <br><i>(Target Tracking & Pathing)</i>"]
    end

    subgraph Flight Control & Avionics Architecture
        C1["⚙️ Flight Controller <br><i>(PX4 / ArduPilot / Custom PID)</i>"]
        C2["⚡ Embedded Microcontroller <br><i>(ESP32 / Custom PCB Avionics)</i>"]
        C3["🚁 Motor ESCs & Actuators"]
    end

    A1 -->|Frame Buffers| B1
    A1 & A2 -->|Visual-Inertial Data| B2
    A3 -->|Telemetry Events| B3
    B1 & B2 -->|Bounding Boxes & State Vector| B3
    B3 <-->|MAVLink / Micro-XRCE-DDS| C1
    C1 -->|PWM / DShot Control Signals| C3
    C2 <-->|Auxiliary Telemetry| C1

    style A1 fill:#3776AB,stroke:#2b5b84,stroke-width:2px,color:#fff
    style A2 fill:#3776AB,stroke:#2b5b84,stroke-width:2px,color:#fff
    style A3 fill:#3776AB,stroke:#2b5b84,stroke-width:2px,color:#fff
    style B1 fill:#EE4C2C,stroke:#bc3318,stroke-width:2px,color:#fff
    style B2 fill:#5C3EE8,stroke:#4128b3,stroke-width:2px,color:#fff
    style B3 fill:#22314E,stroke:#121a2b,stroke-width:2px,color:#fff
    style C1 fill:#00599C,stroke:#003d6b,stroke-width:2px,color:#fff
    style C2 fill:#FF6F00,stroke:#cc5800,stroke-width:2px,color:#fff
    style C3 fill:#000000,stroke:#333,stroke-width:2px,color:#fff
```

> [!NOTE]
> **Hardware-In-The-Loop (HITL) Validation**: All flight control logic, visual SLAM algorithms, and mission planners are benchmarked in Gazebo SITL before physical deployment to ensure zero-risk flight testing.

---

## 🔄 Real-Time Mission & Navigation Lifecycle

The sequence diagram below displays the real-time processing loop for autonomous visual navigation and dynamic target detection:

```mermaid
sequenceDiagram
    autonumber
    actor Pilot as Safety Pilot / Ground Station
    participant FC as Flight Controller (PX4)
    participant ROS as ROS 2 Edge Companion Node
    participant CV as Perception Engine (YOLO/VIO)
    participant NAV as Motion Planner

    Pilot->>FC: Arm Vehicle & Initiate Auto Takeoff
    FC-->>ROS: Telemetry Stream (Attitude, Altitude, Battery)

    rect rgb(20, 30, 20)
        note over ROS,CV: Closed-Loop Visual Navigation
        ROS->>CV: Pass Camera Frames & IMU Sync Signals
        CV->>CV: Process Feature Tracking & Object Detection
        CV-->>NAV: Output Estimated Pose & Target Bounding Boxes
        NAV->>NAV: Calculate Velocity Vector & Obstacle Vector
        NAV->>FC: Send Offboard Setpoint Commands (Position / Velocity)
    end

    FC->>FC: Execute PID Attitude Control Loop
    FC-->>Pilot: Stream Real-Time Telemetry & Target Lock Alert
```

---

## 🛠️ Production Engineering & Mission Challenges

| Mission Domain | Technical Challenge | Our Solution Architecture |
|----------------|---------------------|---------------------------|
| 🧭 GPS-Denied Navigation | Global Positioning System failure in urban or indoor environments causes drift and loss of control. | Implements Visual-Inertial Odometry (VIO) combining high-rate IMU integration with monocular feature tracking. |
| 🆘 Real-Time Search & Rescue | High-altitude aerial imaging requires fast human detection without cloud-latency dependency. | Deploys quantized YOLO models on edge platforms, streaming georeferenced bounding boxes over MAVLink. |
| ✈️ VTOL Efficiency Transition | Transitioning between multirotor hover and fixed-wing forward flight introduces aerodynamic instability. | Custom PCB avionics running tailored transition controllers to balance thrust-to-weight ratios. |
| 🌊 Environmental Waste Tagging | Distinguishing coastal debris against changing ocean reflections and wave noise. | Custom CNN models trained on aerial coastal datasets paired with PID-stabilized gimbal feeds. |

---

## 🛸 Autonomous Drone Systems & Project Portfolio

### Active & Completed Platforms

| System Name | Development Phase | Technical Stack | Primary Mission Focus |
|-------------|-------------------|-----------------|-----------------------|
| GPS-Denied Drone | 🟢 Active | ROS, Computer Vision, Python | Autonomous navigation via real-time optical flow & VIO. |
| Visual Clues Indoor Drone | 🟡 In Development | ROS 2, Deep Learning, Python | Indoor landmark navigation using deep learning markers. |
| Energy Efficient VTOL | 🟠 Prototype | Embedded C, Custom PCB, Data Analysis | Hybrid long-range aerial surveillance and power optimization. |
| SAR: Search & Rescue | 🟢 Active | YOLO, PyTorch, TensorFlow | Disaster zone human detection and automatic GPS tagging. |
| Beach Garbage Drone | 🔵 Completed | PID Control, IMU Sensors, Telemetry | Aerial waste identification and coastal environmental mapping. |
| Budget ESP Drone | 🔵 Completed | ROS, SLAM, WiFi Control | Low-cost modular WiFi UAV for accessible robotics education. |

---

## 🚀 Hardware, Simulation & Software Initialization

### System Prerequisites

- **Operating System:** Ubuntu 22.04 LTS (Recommended for ROS 2)
- **Robotics Middleware:** ROS 2 Humble Hawksbill
- **Simulation Sandbox:** Gazebo Garden / Fortress
- **Toolchains:** Python 3.10+, C++17, PyTorch 2.x, OpenCV 4.x

### Step-by-Step Workspace Setup

#### 1. Repository Instantiation & ROS 2 Workspace Creation

```bash
# Create ROS 2 workspace
mkdir -p ~/arc_ws/src
cd ~/arc_ws/src

# Clone the repository
git clone https://github.com/shreeharsh-patil/ARC.git
cd ..
```

#### 2. Install System Dependencies & Build

```bash
# Update package indexes and install ROS dependencies
rosdep update
rosdep install --from-paths src --ignore-src -r -y

# Build ROS 2 packages using colcon
colcon build --symlink-install
source install/setup.bash
```

#### 3. Launch Gazebo Simulation (SITL)

```bash
# Launch ROS 2 navigation and SITL simulation node
ros2 launch arc_bringup simulation.launch.py vehicle:=gps_denied_quad
```

---

## 📁 Framework Directory Architecture

```
arc_ws/src/ARC/
├─ arc_bringup/                     (Launch scripts, parameters, and configuration files)
├─ arc_perception/                  (YOLO integration, OpenCV pipelines, target tracking)
│  ├─ nodes/                        (Detection nodes and ROS 2 wrappers)
│  └─ models/                       (ONNX & PyTorch weight files)
├─ arc_navigation/                  (VIO nodes, SLAM drivers, visual marker solvers)
├─ arc_control/                     (Offboard velocity setpoint generators & MAVLink bridges)
├─ arc_firmware/                    (Embedded C scripts for ESP32 and custom avionics PCBs)
├─ arc_simulation/                  (Gazebo world models, URDF definitions, airframe configs)
├─ docs/                            (Research whitepapers, schematic diagrams, test logs)
├─ package.xml                      (ROS 2 package dependencies)
└─ README.md                        (Unified documentation)
```

---

## 🏆 Key Achievements & Research Footprint

- 🥇 **1st Place — CONVERGE 3.0**: Awarded top honors for the AEROVISION autonomous navigation platform.
- 🏅 **8 National & International Awards**: Recognized across multi-disciplinary robotics competitions.
- 🚁 **6+ UAV Airframes Deployed**: Ranging from micro ESP-controlled flyers to hybrid long-range VTOLs.
- 📄 **Published Research**: Authored technical research focused on autonomous vision-based aerial navigation.
- 🎓 **Community Impact**: Organized autonomous navigation workshops reaching 50+ student engineers.

---

## 👨‍🚀 Engineering Leadership & Team

- **Kenneth Almeida** — Aerospace & UAV Structural Engineer
- **Shreeharsh Patil** — AI & Computer Vision Lead
- **Ayush Shinde** — Robotics & Embedded Systems Lead
- **Abhishek Paste** — Software & Flight Stack Engineer
- **Kori Hrushikesh** — Aerospace & UAV Engineer

---

## ⚖️ Legal Guidelines & License

> [!WARNING]
> This repository is distributed under the terms of the MIT License. All hardware schematics, ROS 2 modules, and flight control scripts are created for educational, research, and non-military autonomous systems evaluation. Users are responsible for adhering to local aviation authority regulations (e.g., FAA, DGCA) when operating physical UAV hardware.

---

## 👤 Project Maintainer & Repository Owner

Developed and Maintained by **Shreeharsh Patil**.

Feel free to contact me or submit issues via:

- **Email:** shreeharsh.dev@gmail.com
- **GitHub Profile:** github.com/shreeharsh-patil
