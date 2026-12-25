// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "Projects",
          description: "Robotics, SLAM, planning and machine learning projects by Jose A. Chan Pineda.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-experience",
          title: "Experience",
          description: "Research, robotics team and teaching experience of Jose A. Chan Pineda.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/experience/";
          },
        },{id: "nav-education",
          title: "Education",
          description: "Degrees, coursework and certifications of Jose A. Chan Pineda.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/education/";
          },
        },{id: "projects-choosing-the-most-useful-camera-views",
          title: 'Choosing the Most Useful Camera Views',
          description: "Which 5, 10 or 20 photos tell you the most about a 3D scene? We posed it as a convex optimization problem, which also shows how close an answer is to the best possible one.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/active-view-selection/";
            },},{id: "projects-cuda-matrix-multiply",
          title: 'CUDA Matrix Multiply',
          description: "A GPU matrix-multiply kernel, tuned by fitting the work to the chip&#39;s fast on-board memory.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cuda-matrix-multiply/";
            },},{id: "projects-humanoid-tossingbot",
          title: 'Humanoid TossingBot',
          description: "A simulated Unitree G1 humanoid picks up objects it has never seen and throws them into boxes. It starts from physics, then learns to correct its own misses.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/humanoid-tossingbot/";
            },},{id: "projects-lidar-and-visual-inertial-slam",
          title: 'Lidar and Visual-Inertial SLAM',
          description: "Two systems that build a map and track the robot inside it at the same time, one from lidar and one from a stereo camera and motion sensor.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/lidar-visual-inertial-slam/";
            },},{id: "projects-lora-from-scratch",
          title: 'LoRA from Scratch',
          description: "Fine-tuning a small language model by training only 0.05% of its weights, with the method written from scratch.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/lora-from-scratch/";
            },},{id: "projects-lost-amp-found-robot",
          title: 'Lost &amp;amp; Found Robot',
          description: "Show this small car an object, and it explores an unfamiliar room, recognizes the object and drives to it.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/lost-and-found-robot/";
            },},{id: "projects-monocular-visual-odometry",
          title: 'Monocular Visual Odometry',
          description: "Recovering a car&#39;s path from a single video camera by tracking how points move between frames.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/monocular-visual-odometry/";
            },},{id: "projects-rrt-planning-and-trajectory-tracking",
          title: 'RRT* Planning and Trajectory Tracking',
          description: "Planning collision-free paths through 3D obstacle courses, and steering a wheeled robot along a path past obstacles.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/rrt-star-trajectory-tracking/";
            },},{id: "projects-transformer-movie-recommender",
          title: 'Transformer Movie Recommender',
          description: "Built a transformer in PyTorch that predicts the next movie a user will rate, trained on 24.9M MovieLens ratings. It puts the right movie in its top 10 for 28.3% of users, 79% more often than a Markov chain, when ranking against 32,720 movies.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/sasrec-recommender/";
            },},{id: "projects-triton-robotics-tracking-and-evaluation",
          title: 'Triton Robotics: Tracking and Evaluation',
          description: "Tools and fixes for a RoboMaster robot that detects armor panels, estimates their motion and aims at them.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/triton-robotics/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/Jose_Chan_Resume.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%4A%63%70%33%31%36%61%6E%74%6F%6E@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/JoseChanP", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/jose-chan-89909925b", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
