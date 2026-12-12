pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
    }

    environment {
        IMAGE_NAME = 'nodejs-demo-app'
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
                    if errorlevel 1 (
                        echo ERROR: Node.js is not available on this Jenkins agent PATH.
                        exit /b 1
                    )
                    npm --version
                    if errorlevel 1 (
                        echo ERROR: npm is not available on this Jenkins agent PATH.
                        exit /b 1
                    )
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
                    if errorlevel 1 (
                        echo ERROR: Node.js syntax validation failed.
                        exit /b 1
                    )
                    echo Build validation completed; this application requires no compilation step.
                '''
            }
        }

        stage('Test') {
            steps {
                echo 'Running the project test suite.'
                bat label: 'Run Node.js tests', script: '''
                    @echo off
                    npm test
                    if errorlevel 1 (
                        echo ERROR: The Node.js test suite failed.
                        exit /b 1
                    )
                '''
            }
        }

        stage('Docker Image Build') {
            steps {
                echo 'Building the Docker image from the existing Dockerfile.'
                bat label: 'Build Docker image', script: '''
                    @echo off
                    docker version
                    if errorlevel 1 (
                        echo ERROR: Docker is unavailable to the Jenkins agent. Check Docker Desktop and service-account access.
                        exit /b 1
                    )
                    docker build --tag "%IMAGE_NAME%:%BUILD_NUMBER%" --tag "%IMAGE_NAME%:latest" .
                    if errorlevel 1 (
                        echo ERROR: Docker image build failed.
                        exit /b 1
                    )
                    echo Successfully built %IMAGE_NAME%:%BUILD_NUMBER% and %IMAGE_NAME%:latest.
                '''
            }
        }
    }

    post {
        success {
            echo 'CI pipeline completed successfully.'
        }
        failure {
            echo 'CI pipeline failed. Review the error output in the failed stage above.'
        }
    }
}