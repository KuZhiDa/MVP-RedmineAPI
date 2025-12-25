MVP модель для работы с Redmine API, через REST API

На данном этапе реализованы следующие задачи:

- автоматизированная выгрузка данных и парсинг в локальную БД (В момент создания модуля и каждый час с момента создания).
- подготовка сущностей для дальнейшей работы с их метриками.
- Get, Post и Put запросы к Rest API для получения данных, добавления задач и трудозатрат, а также обновления полей задач.
- Docker-конфигурация

Как запустить модель:

- создание файла .env в корне проекта:
  PORT_SERVER=5000
  HOST_DATABASE=db
  PORT_DATABASE=5432
  USERNAME_DATABASE=postgres
  PASSWORD_DATABASE=postgres
  DATABASE=redmine

1. Без Docker:

- установка зависимостей npm install
- запуск приложения npm run start:dev

2. С Docker:
   -запуск docker-compose up --build
