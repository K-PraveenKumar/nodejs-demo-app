# Node.js CI/CD Pipeline Using GitHub Actions

This project demonstrates how to automate the testing and deployment of a Node.js application using GitHub Actions and Docker.

### Tools Used
- Node.js
- GitHub
- GitHub Actions
- Docker
- Docker Hub

### How It Works
Whenever code is pushed to the `main` branch, GitHub Actions automatically runs the tests, builds a Docker image, and pushes it to Docker Hub.

### Run the Application
```bash
npm install
npm test
node app.js
```

### Run with Docker
```bash
docker build -t nodejs-demo-app .
docker run -d -p 3001:3000 nodejs-demo-app
```

### Outcome
Successfully created an automated CI/CD pipeline that tests the application and publishes its Docker image without needing to perform these steps manually.
