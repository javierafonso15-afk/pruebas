
pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    stages {
        stage('Clonacion') {
            steps {
                echo 'Codigo del repositorio disponible'
                checkout scm
            }
        }

        stage('Instalacion') {
            steps {
                bat 'npm install'
            }
        }

        stage('Pruebas') {
            steps {
                bat 'npm test'
            }
        }

        stage('Construccion') {
            steps {
                bat 'npm run build'
            }
        }

        stage('Despliegue') {
            steps {
                bat 'if not exist despliegue mkdir despliegue'
                bat 'copy /Y dist\\app.js despliegue\\app.js'
                echo 'Despliegue local completado'
            }
        }
    }
}
