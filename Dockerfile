FROM node:20-alpine

WORKDIR /app

# 의존성 파일 복사 및 설치
COPY package*.json ./
RUN npm install

# 소스파일 복사
COPY ./ ./

# 복사한 소스들을 빌드
RUN npm run build

# 서비스 포트노출
EXPOSE 3000

# Nest.js 서버 실행
CMD ["npm", "start"]