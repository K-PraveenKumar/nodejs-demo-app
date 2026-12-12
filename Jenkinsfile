
pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
    }

    environment {
        IMAGE_NAME = 'nodejs-demo-app'
        DOCKERHUB_REPO = 'praveenkumar2017/nodejs-demo-app'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out the configured repository and branch.'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Node.js dependencies.'
                bat label: 'Install Node.js dependencies', script: '''
                    @echo off
                    node --version
                    if errorlevel 1 exit /b 1
                    npm --version
                    if errorlevel 1 exit /b 1
                    npm install --no-audit --no-fund
                '''
            }
        }

        stage('Build') {
            steps {
                echo 'Validating the Node.js application entry point.'
                bat label: 'Check application syntax', script: '''
                    @echo off
                    node --check app.js
                    if errorlevel 1 exit /b 1
                    echo Build validation completed.
                '''
            }
        }

        stage('Test') {
            steps {
                echo 'Running the project test suite.'
                bat label: 'Run Node.js tests', script: '''
                    @echo off
                    npm test
                    if errorlevel 1 exit /b 1
                '''
            }
        }

        stage('Docker Image Build') {
            steps {
                echo 'Building the Docker image.'
                bat label: 'Build Docker image', script: '''
                    @echo off
                    docker version
                    if errorlevel 1 exit /b 1
                    docker build --tag "%IMAGE_NAME%:%BUILD_NUMBER%" --tag "%IMAGE_NAME%:latest" .
                    if errorlevel 1 exit /b 1
                    echo Docker image build successful.
                '''
            }
        }

        stage('Docker Hub Push') {
            steps {
                echo 'Pushing Docker images to Docker Hub.'
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-credentials',
                    usernameVariable: 'DOCKERHUB_USERNAME',
                    passwordVariable: 'DOCKERHUB_PASSWORD'
                )]) {
                    bat label: 'Login and push Docker images', script: '''
                        @echo off
                        powershell -NoProfile -Command "$env:DOCKERHUB_PASSWORD | docker login --username $env:DOCKERHUB_USERNAME --password-stdin"
                        if errorlevel 1 exit /b 1

                        docker tag "%IMAGE_NAME%:%BUILD_NUMBER%" "%DOCKERHUB_REPO%:%BUILD_NUMBER%"
                        if errorlevel 1 exit /b 1

                        docker tag "%IMAGE_NAME%:latest" "%DOCKERHUB_REPO%:latest"
                        if errorlevel 1 exit /b 1

                        docker push "%DOCKERHUB_REPO%:%BUILD_NUMBER%"
                        if errorlevel 1 exit /b 1

                        docker push "%DOCKERHUB_REPO%:latest"
                        if errorlevel 1 exit /b 1

                        docker logout
                        echo Both Docker images pushed successfully.
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'CI/CD pipeline completed successfully.'
        }
        failure {
            echo 'Pipeline failed. Review the failed stage in Console Output.'
        }
    }
}
