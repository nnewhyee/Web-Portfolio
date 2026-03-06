
git clone https://github.com/nnewhyee/Web-Portfolio.git .

git branch
git branch develop
git push --set-upstream origin develop

############################

# 복사, 아직 커멘드 라인에 붙여넣진 않음
git fetch origin
git checkout develop # checkout 대신 switch도 가능

#############################

git branch # 현재 브랜치 확인
git fetch origin # 원격 저장소의 브랜치 정보를 가져옴
git checkout develop # 브랜치 생성 및 이동

# 작업 진행
git add . # 변경사항을 스테이징
git commit -m "feat: test one" # 커밋
git push # 원격 저장소에 푸시

############################# 

# <커밋 규칙>
# init: 초기 세팅
# docs: 문서 수정
# chore: 기타 설정 변경

# feat: 기능 추가
# style: 스타일 변경
# fix: 버그 수정
# refactor: 리팩토링

#############################

# local에서 해야 하는 것
git checkout develop
git pull
git branch -d 브랜치이름 # 브랜치 삭제