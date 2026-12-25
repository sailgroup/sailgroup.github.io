# SAIL: Spectroscopy and AI Lab

국민대학교 화학부 **정준영 교수 연구실** 웹사이트.
Live: https://sail.kookmin.ac.kr

---

## 콘텐츠 추가 / 수정

모든 콘텐츠는 `_data/` 폴더의 YAML 파일에 있습니다. GitHub에서 해당 파일을 편집해 커밋하면 1~3분
뒤 사이트에 반영됩니다. 입력 형식이 잘못된 경우(필수 항목 누락, 없거나 깨진 이미지 파일, 날짜 형식 오류,
YAML 형식 오류 등)에는 빌드 단계에서 검증되어 무엇을 고쳐야 하는지 알려주며, 잘못된 페이지가
게시되지 않습니다. 확인하는 법은 [고친 뒤 확인하기](#고친-뒤-확인하기)에 있습니다.

| 대상 | 파일 |
| --- | --- |
| 논문 | `_data/publications.yml` |
| 논문 코드·데이터 링크 (GitHub, Figshare 아이콘) | `_data/publications.yml` 에서 그 논문의 `code: ""`(코드 저장소)·`dataset: ""`(데이터셋) 따옴표 안에 주소 ([자세히](#논문에-코드와-데이터-링크-달기-github-figshare-아이콘)) |
| 멤버·동문 | `_data/people.yml` (`status: current` 또는 `alumni`, [추가 · 졸업 처리](#새-멤버-추가하기)) |
| 동문 페이지의 줄 (포닥 · 박사 · 석사 · 학부생) | `_data/people_groups.yml` ([자세히](#졸업-처리-동문으로-옮기기)) |
| PI 페이지 (소개 · 학력 · 경력 · 수상) | `_data/pi.yml` ([자세히](#pi-페이지-_datapiyml)) |
| 뉴스 | `_data/news.yml` |
| 홈 화면 인터뷰 영상 | `_data/home.yml` 의 `interview` ([자세히](#홈-화면-인터뷰-영상-_datahomeyml-의-interview)) |
| 사진 | `assets/images/photos/` 에 이미지 업로드 후 `_data/photos.yml` |
| 연구 분야 | `_data/research.yml` (영어 연구 페이지 `/research/` 와 홈 화면에 제목·본문 전문·그림이 함께 표시. 한국어 `overview.ko`·`title_ko`·`body_ko` 는 한국어 연구 페이지 `/research/ko/` 에 표시되고, 비어 있는 항목은 그 자리에 영어가 나옴. 그림 설명과 캡션은 영어 그대로. D65) |
| 주제(테마) | `_data/themes.yml` (필터 칩의 개수·색·이름·순서를 한 곳에서 편집) |
| 논문 지도 (Publications 오른쪽 위 `Map`) | 따로 고칠 파일이 없음. 논문의 `themes` 로 자동으로 그려지고, 논문을 추가하면 지도에도 나옴 (주제 하나가 선 하나, 논문 하나가 역 하나. D79) |
| 모집(Positions) | `_data/positions.yml` (박사후연구원·대학원생·학부 연구생 안내, 학부 모집 프로젝트) |

저자 목록의 PI 이름 `Joonyoung F. Joung` 은 자동으로 굵게 표시됩니다. 랩 논문의 저자 목록에 있는 PI·멤버·동문의
이름은 각자의 페이지(`/pi/`, `/people/<slug>/`)로 연결됩니다(D67).

사진(`people/`·`photos/`·`pubs/`)은 원본 크기 그대로 올려도 됩니다. 배포할 때 사이트에 올라가는 사본만
웹용 크기로 자동으로 줄여지고(인물 800px, 사진 1600px, 논문 그림 1200px), 저장소의 원본은 그대로 남습니다.
사이트 사본에서는 촬영 위치(GPS) 같은 사진 정보도 지워지지만, 저장소는 공개되어 있고 원본을 그대로 보관하므로
휴대폰 사진은 위치 정보 없이 저장해 올려 주세요. 사진은 JPG로 올립니다(아이폰 기본 형식인 HEIC는 크롬 등
대부분의 브라우저에서 보이지 않습니다).

이미 올린 그림 파일은 GitHub 에서 이름을 바꾸지 않습니다. 2026-10-31 편집 화면에서 사진 이름을 바꾸자 파일
내용이 지워져 2바이트만 남았고 사진 페이지에 깨진 그림이 떴습니다. 이름을 바꾸려면 새 이름으로 다시 올립니다.
그리고 YAML 의 파일 이름을 고친 뒤 옛 파일을 지웁니다. 비었거나 그림이 아닌 파일은 이제 빌드가 멈추고 알려 줍니다(D69).

### 고친 뒤 확인하기

1. 커밋한 뒤 저장소의 **Actions** 탭을 엽니다. 맨 위 항목이 방금 한 커밋입니다. 노란 점은 진행 중, 초록색
   체크는 반영 끝, 빨간색 X 는 실패입니다.
2. 실패하면 사이트는 이전 상태 그대로입니다. 빨간색 X 항목을 누르면 **Annotations** 칸에 고칠 곳이 나옵니다.
   `Data check` 는 빠진 항목이나 틀린 파일 이름 같은 내용 문제입니다. `YAML` 은 파일 형식 문제로, 파일 이름과
   줄 번호를 알려 줍니다. 고쳐서 다시 커밋하면 됩니다.
3. 초록색인데 사이트가 그대로이면 브라우저가 이전 파일을 들고 있는 것입니다. `Ctrl+Shift+R`(Mac은
   `⌘+Shift+R`)로 페이지를 새로 받습니다. 사진을 눌러 크게 보는 창은 새로고침으로도 바뀌지 않을 수 있으니
   10분쯤 기다리거나 시크릿 창에서 봅니다.

### YAML 쓸 때 주의할 점

- 들여쓰기는 스페이스로 하고 위아래 항목과 같은 칸에 맞춥니다. 한 칸만 어긋나도 빌드가 멈춥니다.
- 값 안에 `: ` 나 ` #` 이 들어가면 값 전체를 큰따옴표로 감쌉니다(예: `title: "Award: Best Paper"`). 따옴표가
  없으면 `: ` 에서는 빌드가 멈추고, ` #` 뒤는 주석으로 읽혀 말없이 사라집니다.
- `"2026.10"` 처럼 점이 든 날짜는 따옴표로 감쌉니다. 따옴표가 없으면 숫자로 읽혀 `2026.1` 로 보입니다(PI 페이지의
  날짜는 빌드가 알려 줍니다). 논문의 `year:` 처럼 "따옴표 없는 숫자"라고 적힌 칸은 그대로 둡니다.

### 논문: `_data/publications.yml` (최신 항목을 위에)
```yaml
- id: 42                       # 필수: 겹치지 않는 새 번호
  title: "논문 제목"            # 필수
  authors: "Joonyoung F. Joung*, Jihwan Kim"   # 필수
  journal: "Nature"            # 필수
  year: 2026                   # 필수 (따옴표 없는 숫자)
  ref: "47, 317-327"           # 선택: 권·페이지를 자유 텍스트로 (예: "Advance Article"). 대부분의 논문은 아래 vol/issue/pages 방식
  doi: "https://doi.org/10.1038/..."           # 선택
  preprint_url: "https://arxiv.org/abs/..."    # 선택 (arXiv/ChemRxiv 자동 판별)
  code: ""                                     # 선택: 코드 저장소 주소. 없으면 비워 둠 (아래 "논문에 코드와 데이터 링크 달기")
  dataset: ""                                  # 선택: 데이터셋 주소(Figshare 등). 없으면 비워 둠
  themes: ["Reaction pathway prediction"]      # 선택: _data/themes.yml 에 있는 이름만
  image: "pub-42.jpg"          # 선택: assets/images/pubs/ 에 업로드
  abstract: "English abstract."                # 선택 (한국어 초록이 없으면 그대로 전부 표시)
  abstract_ko: "한국어 초록."                   # 선택 (초록으로 표시, 영어 초록은 그 아래 접힘)
```
목록과 상세 페이지(`/publications/42/`)가 자동 생성됩니다. 저자 목록에 멤버 이름이 포함되면 해당
멤버 페이지에도 자동으로 표시됩니다(논문의 저자 표기가 멤버의 `name` 과 정확히 일치해야 함. 다르게
표기됐으면 그 멤버의 `people.yml` 항목에 `author_aliases: ["다른 표기"]` 를 추가).

> **권·호·페이지 자동 서식(선택):** `ref` 대신 `vol:`/`issue:`/`pages:` 를 쓰면 자동으로
> *권* (호), 페이지 형태로 조판됩니다. 예: `vol: 47`, `issue: 3`, `pages: "317-327"` → *47* (3), 317-327.
> `vol` 이 있으면 `ref` 는 무시되므로 둘 중 하나만 쓰세요.

> **큰 그림(선택):** 논문 페이지는 그 논문의 그림을 제목 아래에 보여 줍니다. 썸네일
> (`image: "pub-42.jpg"`)보다 큰 그림이 있으면 같은 폴더(`assets/images/pubs/`)에 이름 끝에
> `-full` 을 붙여 올립니다(예: `pub-42-full.jpg`). 그러면 큰 그림을 보여 주고, 누르면 화면 가득
> 열립니다. 썸네일처럼 그 논문에 실린 그래픽 초록이나 그림이어야 합니다. 없으면 썸네일을 그대로
> 보여 줍니다.
>
> **BibTeX:** DOI 가 있는 논문은 논문 페이지와 `/publications.bib`(모든 논문)에 BibTeX 항목이
> 자동으로 만들어집니다. DOI 가 아직 없어도 `preprint_url` 이 arXiv 링크나 ChemRxiv DOI 링크면
> 프리프린트 항목이 만들어지고, `doi` 를 채우면 저널 항목으로 바뀝니다. 따로 적을 것은 없습니다.
>
> **화학식의 아래첨자 · 위첨자:** 제목이나 초록의 화학식은 출판사 표기처럼 `<sub>` · `<sup>` 로
> 감쌉니다. `CO<sub>2</sub>` 는 2 가 아래에 작게, `Mg<sup>2+</sup>` 는 2+ 가 위에 작게 보입니다. 탭
> 제목 · 검색 결과 · llms.txt 에는 `CO2` 처럼 평문으로, BibTeX 에는 `CO\textsubscript{2}` 로
> 들어갑니다. 쓸 수 있는 태그는 이 둘뿐입니다. 닫지 않은 첨자가 있으면 빌드가 어느 논문인지 알려
> 주며 멈춥니다.

### 논문에 코드와 데이터 링크 달기 (GitHub, Figshare 아이콘)

논문마다 코드 저장소 칸 `code: ""` 와 데이터셋 칸 `dataset: ""` 이 있습니다. 공개된 곳이 있으면 따옴표
안에 주소만 넣으면 됩니다. Publications 목록, 논문 페이지, 저자인 멤버의 페이지에서 **DOI·arXiv 로고
오른쪽**에 GitHub, Figshare 아이콘이 이 순서로 생기고(주제 태그 바로 앞), 누르면 새 탭에서 열립니다.
비워 둔 칸은 아이콘이 없습니다.

1. [`_data/publications.yml` 편집 화면](https://github.com/sailgroup/sailgroup.github.io/edit/main/_data/publications.yml)을 엽니다.
2. 편집 화면 안을 한 번 누른 뒤 `Ctrl+F`(Mac은 `⌘+F`)로 논문 번호를 찾습니다. 예: `id: 37`.
   번호는 사이트 Publications 목록 왼쪽의 숫자이고, 논문 페이지 주소(`/publications/37/`)의 숫자입니다.
   찾은 줄 바로 아래 `title:` 이 그 논문인지 확인합니다(`id: 3` 으로 찾으면 `id: 39` 가 먼저 걸립니다).
3. 코드 저장소 주소는 `code: ""`, 데이터셋 주소는 `dataset: ""` 의 따옴표 안에 붙여 넣습니다. 새 줄을
   만들 필요는 없습니다.
4. 오른쪽 위 초록색 **Commit changes...** 를 누르고, 뜨는 창에서 다시 **Commit changes** 를 누릅니다.
   1~3분 뒤 사이트에 아이콘이 나타납니다. 바로 보이지 않으면 `Ctrl+Shift+R`(Mac은 `⌘+Shift+R`)로
   새로고침합니다.

```yaml
- id: 37
  title: "Electron flow matching for generative reaction mechanism prediction"
  ...
  code: "https://github.com/FongMunHong/FlowER"              # ← 코드 저장소 주소
  dataset: "https://doi.org/10.6084/m9.figshare.32513667"    # ← 데이터셋 주소
  themes:
```

- 주소는 `https://` 로 시작하는 전체 주소로, 칸 하나에 하나만 적습니다.
- 어떤 아이콘이 뜰지는 주소를 보고 정해집니다.
  - `code`: github.com 주소는 GitHub 로고, 그 밖의 곳(GitLab 등)은 회색 코드 아이콘
  - `dataset`: Figshare 주소(`https://figshare.com/...`, 또는 `https://doi.org/10.6084/...` 인 Figshare
    DOI)는 Figshare 로고, 그 밖의 곳(Zenodo 등)은 회색 데이터 아이콘
- 링크를 없애려면 따옴표 안을 비웁니다(`code: ""`, `dataset: ""`). 줄은 지우지 않아도 됩니다.
- 다음과 같은 실수는 사이트 빌드가 멈추면서 몇 번 논문의 무엇이 문제인지 알려 줍니다. 고칠 때까지 사이트는
  이전 상태 그대로입니다([고친 뒤 확인하기](#고친-뒤-확인하기)).
  - 주소 앞의 `https://` 가 빠짐 (예: `github.com/sailgroup/MEMo`)
  - 예시의 `...` 를 그대로 둠
  - 한 논문에 `code:` 줄(또는 `dataset:` 줄)이 둘
  - `code:`·`dataset:` 줄을 초록(abstract) 본문처럼 네 칸 들여 씀
- 이 저장소에 쓰기 권한이 없는 사람이 1번 링크로 편집하면, GitHub 가 사본(fork)을 만들어 변경
  요청(Pull request)으로 보내도록 안내합니다. 관리자가 합치면 반영됩니다.
- 코드 저장소를 이미 찾아본 논문(주소와 근거)은 [`DECISIONS.md`](DECISIONS.md) 의 D44 에, 데이터셋
  링크를 넣은 내력은 D46 에 적혀 있습니다.

### 사람 (멤버·동문): `_data/people.yml`
멤버와 동문을 한 파일에서 관리합니다. `status` 가 **어느 페이지에 뜰지만** 결정합니다.
```yaml
- name: Gildong Hong           # 필수
  status: current              # 필수: current(현재 멤버) 또는 alumni(동문)
  role: M.S. Student           # 필수
  department: School of Artificial Intelligence   # 선택: 본인 소속 학부/학과 (랩 학과와 다를 때 표기)
  name_ko: 홍길동               # 선택
  email: hong@kookmin.ac.kr    # 선택
  photo: gildong-hong.jpg      # 선택: assets/images/people/ 에 업로드 (정사각형 권장)
  photo_hover: gildong-hong-hover.jpg   # 선택: 마우스를 올리면 바뀌는 두 번째 사진 (assets/images/people/ 에 업로드)
  slug: gildong-hong           # 선택: 영문 소문자, 개인 페이지 주소가 됨
  joined: "2026-03-01"         # 선택: YYYY-MM-DD
  description: >               # 선택: 개인 페이지의 논문 목록 위에 "About" 섹션으로 표시되는 짧은 소개
    한두 문장 소개를 여기에 적습니다. 들여쓰기만 유지하면
    여러 줄로 나눠 적어도 한 문단으로 합쳐집니다.
```
개인 페이지(`/people/gildong-hong/`)와, `status` 에 맞는 그리드(Members 또는 Alumni)에 자동 등록됩니다.
소셜 링크는 실제 URL이 있을 때만: `linkedin:` `github:` `scholar:` `orcid:` `website:`. 논문 저자명이
`name` 과 다르면 `author_aliases: ["다른 표기"]`. 동문은 `note:` 에 지금 있는 곳을 적습니다(아래 졸업 처리 4번).

#### 새 멤버 추가하기

1. 사진을 [`assets/images/people/` 업로드 화면](https://github.com/sailgroup/sailgroup.github.io/upload/main/assets/images/people)에
   끌어다 놓고 **Commit changes** 를 누릅니다. 파일 이름은 영문 소문자와 `-` 로 씁니다(예: `gildong-hong.jpg`).
   정사각형 JPG 를 권장합니다.
2. [`_data/people.yml` 편집 화면](https://github.com/sailgroup/sailgroup.github.io/edit/main/_data/people.yml)을
   열고 위 예시를 복사해 붙여 넣은 뒤 칸을 채웁니다. `photo:` 에는 1번에서 올린 파일 이름만 적습니다.
3. 오른쪽 위 초록색 **Commit changes...** 를 누르고, 뜨는 창에서 다시 **Commit changes** 를 누릅니다. 1~3분 뒤
   Members 페이지와 개인 페이지에 나타납니다.

Members 페이지는 이 파일에 적힌 순서대로 보여 줍니다. 앞에 보이게 하려면 그 사람의 블록을 위쪽에 둡니다.

#### 졸업 처리: 동문으로 옮기기

1. `_data/people.yml` 편집 화면에서 `Ctrl+F`(Mac은 `⌘+F`)로 그 사람의 이름을 찾습니다.
2. `status: current` 를 `status: alumni` 로 바꿉니다. 블록을 옮기거나 지울 필요는 없습니다.
3. `role` 이 마친 과정을 가리키는지 봅니다(예: `M.S. Student`, `UROP`). 동문 페이지의
   어느 줄에 들어갈지가 이 낱말로 정해집니다(아래 표).
4. 지금 있는 곳을 `note:` 에 한 줄로 적습니다(예: `note: University of British Columbia`). 동문 카드에서는 회색
   역할 아래에 검은 글씨로, 개인 페이지에서도 회색 역할 아래 맨 끝 줄에 검은 글씨로 보입니다. 카드가 길어지지 않게 직함은 빼고 기관이나
   학과 이름만 적습니다(예: `Applied Chemistry, Kookmin University`).
5. **Commit changes** 를 누릅니다.

개인 페이지 주소(`/people/<slug>/`)는 그대로라 **뉴스 등 어디서 건 링크가 깨지지 않습니다**(예전
`/members/<slug>/`·`/alumni/<slug>/` 주소도 이 페이지로 연결됩니다).

**동문 페이지의 줄.** 동문은 아래 표의 순서로 줄을 나눠 보여 줍니다. 아직 아무도 없는 줄도 이름은 보이고, 그 옆에
`None yet.` 이 한 줄 적힙니다(지금은 학부생 줄에만 사람이 있습니다). 줄 안의 순서는 `people.yml` 에 적힌 순서입니다.

| `role` 에 들어 있는 낱말 | 들어가는 줄 | 직접 정할 때 |
| --- | --- | --- |
| `Postdoc` (예: Postdoctoral Researcher) | Postdoctoral Researchers | `group: postdoc` |
| `Ph.D.` 또는 `PhD` (예: Ph.D. Student, M.S./Ph.D. Integrated Course) | Ph.D. Students | `group: phd` |
| `M.S.` 또는 `Master` (예: M.S. Student) | M.S. Students | `group: ms` |
| `Undergraduate`, `UROP`, `B.S.` (예: UROP, Visiting UROP) | Undergraduate Researchers (사진이 작음) | `group: undergrad` |

- 표의 위쪽 줄부터 맞춰 봅니다. 그래서 석박사 통합과정(`M.S./Ph.D. Integrated Course`)은 박사 줄에 들어갑니다.
  통합과정을 석사로 마쳤다면 그 사람 항목에 `group: ms` 를 적습니다. 대소문자는 가리지 않습니다.
- 낱말은 `role` 속 단어의 앞부분과 맞춰 봅니다. `Postdoc` 은 `Postdoctoral` 에 맞고, 단어 중간에 든
  글자(`European` 속의 `urop`)는 맞지 않습니다.
- 표의 낱말이 하나도 없으면(예: `role: Visiting Student`) 빌드가 멈추고, Actions 의 **Annotations** 에 그 사람과
  고칠 방법이 나옵니다. `group:` 을 적거나 `role` 을 고치면 됩니다. 고칠 때까지 사이트는 이전 상태 그대로입니다.
- 줄 이름 · 순서 · 낱말은 [`_data/people_groups.yml`](_data/people_groups.yml) 에서 바꿉니다. `small: true` 인 줄은
  사진이 작아 한 줄에 더 많이 들어갑니다.

> **마우스를 올리면 사진이 바뀌게 하기(선택):** `photo_hover:` 에 두 번째 사진 파일명을 적고 그 사진을
> `assets/images/people/` 에 함께 올리면, 멤버 그리드에서 카드 사진에 마우스를 올렸을 때 두 번째 사진으로
> 부드럽게 바뀝니다(예: 증명사진과 캐주얼 사진). 두 번째 사진이 없으면 이 줄을 안 적으면 그만이고,
> 터치 기기(휴대폰 등)에서는 기본 사진만 보입니다. 어느 멤버에게나 같은 방식으로 쓸 수 있습니다.

**개인 논문**(랩 논문 목록에 없는, 이전 소속 논문 등)은 그 사람 항목에 `publications:` 로 추가합니다.
랩 논문과 합쳐 최신순 정렬, 제목은 DOI로 연결, 본인 이름이 굵게 표시됩니다.
```yaml
  publications:                # 사람 항목 안에 추가
    - title:   "Paper title"
      authors: "Gildong Hong, A. Coauthor"
      journal: "Journal Name"
      year:    2023            # 따옴표 없는 숫자
      doi:     "https://doi.org/10.xxxx/yyyy"   # 선택: 제목이 이 주소로 연결됨
      code:    ""                               # 선택: 코드 저장소 주소 (GitHub 아이콘)
      dataset: ""                               # 선택: 데이터셋 주소 (Figshare 아이콘)
```

### PI 페이지: `_data/pi.yml`
PI 페이지(`/pi/`)의 소개(`bio`), 학력(`education`), 경력(`career`), 수상(`awards`)이 이 파일에 있습니다. 사진 아래
연락처의 교수 연구실 `office`(핀 아이콘)와 실험실 `lab`(플라스크 아이콘, D70)도 여기 있습니다. 목록은 적힌
순서대로 보이니 새 항목은 그 목록 맨 위에 넣습니다. 수상은 Career Summary 아래 **Awards** 에 나옵니다(D68).
```yaml
awards:
  - name: "Faculty Merit Award (Outstanding Paper)"   # 필수: 상 이름 (굵게)
    org: Kookmin University (80th Anniversary)         # 선택: 준 곳 (둘째 줄)
    date: "2026.10"                                    # 선택: 오른쪽 날짜 (따옴표 안에 적은 그대로 보임)
```
학력은 `degree` · `institution` · `date`, 경력은 `role` · `org` · `period` 로 같은 모양입니다. `advisor:` 를 적으면
둘째 줄 끝에 지도교수 이름이 붙습니다.

### 뉴스: `_data/news.yml`
```yaml
- date: "2026-06-20"           # 필수: YYYY-MM-DD (최신순 정렬 기준)
  display_date: ""             # 선택: 날짜 대신 표시할 문구 (예: "March 2025", "2026")
  category: award              # people | publication | award | talk | event | media (잡지 · 신문 기사, 논문 아님)
  title: "최우수 포스터상 수상"  # 필수
  body: "한두 문장 설명."        # 선택
  link: "/publications/41/"    # 선택: 내부 경로 또는 https 주소
  link_text: "자세히"           # 선택: 링크 라벨 (기본값 "Details")
  links_label: "In the press"  # 선택: 아래 links 앞에 붙는 말 (쌍점은 자동)
  links:                       # 선택: 같은 줄에 더 붙일 링크 (학교 소식, 언론 기사 등)
    - text: "JoongAng Ilbo"
      url: "https://www.joongang.co.kr/article/..."
```
가장 최근 3개는 홈 화면에도 표시됩니다. `links` 의 링크는 `link` 옆 같은 줄에 붙고, `https://` 주소는 새 탭에서
열립니다.

### 홈 화면 인터뷰 영상: `_data/home.yml` 의 `interview`
홈 화면 Research 소개 문단 옆의 영상입니다. 페이지를 열 때는 저장해 둔 사진만 보이고 YouTube 는 부르지 않습니다.
사진을 누르면 그 자리에서 영상이 재생됩니다.
```yaml
interview:
  youtube: Jve6-fJS7Oc          # 필수: 영상 주소 https://youtu.be/Jve6-fJS7Oc 의 마지막 11자리
  title: The Convergence of Chemistry and Artificial Intelligence   # 필수: 사진 아래 첫 줄
  by: Interview by Kookmin University, October 2025                # 선택: 둘째 줄
  length: "8:26"                # 선택: 사진 위에 보이는 영상 길이
  poster: home-interview.jpg    # 필수: assets/images/ 에 올린 16:9 사진
```
- 다른 영상으로 바꾸려면 `youtube` 와 `poster` 를 함께 바꿉니다. 사진은 YouTube 가 그 영상에 보여 주는 썸네일을
  그대로 씁니다. `https://i.ytimg.com/vi/<youtube 값>/maxresdefault.jpg` 를 열어 저장하면 가로 1280px 의 16:9
  JPG 이고, 그 파일을 `assets/images/` 에 올립니다.
- 블록 전체를 지우면 홈 화면에서 영상이 빠집니다.
- `youtube` 가 11자리가 아니거나 사진 파일이 없으면 빌드가 멈추고 무엇이 틀렸는지 알려 줍니다.

### 사진: `_data/photos.yml` (최신 항목을 위에)
```yaml
- image: photos/photo-26.jpg   # 필수: assets/images/photos/ 에 업로드 (큰 사진은 배포 때 1600px로 자동 축소)
  title: "2026.06.20. 워크숍"   # 선택
  caption: "한 줄 설명"         # 선택
```
1. 저장소에서 `assets/images/photos/` 폴더를 열고 **Add file → Upload files** 로 사진을 올립니다. 파일 이름은
   이때 정합니다(올린 뒤에는 바꾸지 않습니다. 위 그림 안내 참고).
2. `_data/photos.yml` 맨 위에 위 블록을 하나 더합니다. `image:` 에는 올린 파일 이름을 한 글자도 다르지 않게 적습니다.

### 모집: `_data/positions.yml`
모집 안내 페이지(`/positions/`)의 모든 문구가 이 파일에 있습니다(한국어). `intro`(소개글)와
`sections`(역할별 안내) 목록으로 이루어집니다. 각 역할은 제목(`title`)과 문단(`paragraphs`)을 갖습니다.
```yaml
sections:
  - title: 대학원생                 # 역할 제목
    paragraphs:
      - "문단 1."                   # 한 항목이 한 문단
      - "문단 2."
```

**모집 프로젝트 카드(표) 추가하기:** 지금은 '학부 연구생' 아래에 4개의 카드가 있습니다. 같은 카드를
대학원생·박사후연구원 등 **어느 역할에든** 넣을 수 있습니다. 그 역할 항목 안에 `projects_title`(소제목,
생략 가능)과 `projects`(카드 목록)를 추가하기만 하면 됩니다.
```yaml
  - title: 대학원생
    paragraphs:
      - "..."
    projects_title: 대학원생 모집 프로젝트   # 카드 위 소제목 (생략하면 소제목 없이 카드만)
    projects:
      - title: 프로젝트 제목               # 카드 제목 (1, 2, 3… 번호 자동)
        body: 프로젝트 설명.
        requires: 유기화학                 # 선택: '필요 지식:' 줄로 표시
      - title: 다른 프로젝트
        body: 설명.
```
카드를 추가/삭제하려면 `projects` 아래 블록을 더하거나 지우면 됩니다. (`_data/positions.yml` 의 대학원생
항목에는 복사해서 바로 쓸 수 있는 주석 예시가 들어 있습니다.) 본문 어디든 `그룹 가이드` 라고 쓰면
자동으로 그룹 가이드 문서로 링크됩니다.

---

## 디자인·서식 바꾸기 (어느 파일을 고치나)

내용(논문·멤버 등)이 아니라 **보이는 모양/서식**을 바꾸려면 아래 파일을 고칩니다. GitHub에서
파일을 열면 **맨 위 주석에 무엇을 하는지와 예시**가 적혀 있으니 그대로 수정 후 커밋하세요.

| 바꾸고 싶은 것 | 파일 |
| --- | --- |
| 논문 서지 형식 (저널·권·페이지 사이 콤마/괄호 등) | `_includes/pub-citation.html` |
| 주제 태그 색·이름·개수·순서 | `_data/themes.yml` |
| 상단 메뉴(네비) 항목 (푸터의 링크도 이 목록을 따라 함께 바뀜) | `_data/navigation.yml` |
| 푸터 구성 (연락처 값은 `_data/home.yml` 의 `contact`) | `_includes/footer.html` |
| 푸터의 GitHub 아이콘이 여는 주소 (연구실 GitHub 조직) | `_config.yml` 의 `github_org` |
| 논문 목록 한 줄(번호·제목·저자·배지·태그) | `_includes/pub-item.html` |
| 논문 링크 아이콘 (DOI·arXiv·GitHub·Figshare) 순서 | 목록: `_includes/pub-item.html`, 논문 페이지: `_layouts/publication.html` |
| 코드 아이콘 그림 (GitHub 로고, 회색 코드 아이콘) | `assets/images/github.svg`, `assets/images/code.svg` 파일을 같은 이름으로 교체 (어느 주소에 어느 그림인지는 `_includes/code-badge.html`) |
| 데이터 아이콘 그림 (Figshare 로고, 회색 데이터 아이콘) | `assets/images/figshare.svg`, `assets/images/data.svg` 파일을 같은 이름으로 교체 (어느 주소에 어느 그림인지는 `_includes/dataset-badge.html`) |
| 멤버/동문 개인 페이지 카드 | `_includes/person-profile.html` |
| PI · Members · Alumni 페이지 구성 | `pi.html` · `members.html` · `alumni.html` (동문 페이지의 줄 이름과 순서는 `_data/people_groups.yml`) |
| 홈 화면 구성 (최근 뉴스·연구·저널 표지) | `index.html` |
| 상단 로고 | `assets/images/sail-logo.svg` (글자를 윤곽선으로 바꾼 그림. `sail-logo.png` 를 그대로 다시 그린 것) |
| 사진·표지·그림을 크게 보는 창(뷰어) | `assets/js/viewer.js`, `_includes/lightbox.html` |
| 상단 메뉴의 유리 효과, 논문 페이지 그림 위의 돋보기 | `assets/js/glass.js` (색과 빛은 `assets/css/main.scss` 의 `glass` 부분) |
| 논문 BibTeX 항목 형식 | `_plugins/bibtex.rb` |
| 전체 색상·글꼴·간격(디자인 토큰) | `assets/css/main.scss` 맨 위 `:root` |

예) "저널명과 권 사이에 콤마" → `_includes/pub-citation.html` 을 열면 형식 예시와 함께 콤마
위치가 보입니다.

---

## 유지보수

- **Jekyll** + **GitHub Actions** 로 빌드·배포합니다(Pages source = GitHub Actions). 개발 머신에
  로컬 Ruby가 없어 **CI 빌드가 기준**입니다. `dev` 브랜치는 빌드만, `main` 브랜치는 빌드 후 배포.
- 콘텐츠는 전부 `_data/*.yml`. `_plugins/generate_pages.rb` 가 데이터로부터 멤버·동문·논문
  페이지를 생성하고, `_plugins/validate_data.rb` 가 빌드 시 데이터를 검증합니다. 공용 마크업은
  `_includes/` 에 있습니다.
- 빌드 도구 버전은 `Gemfile.lock` 과 `.github/scripts/package-lock.json` 으로 고정되어 있고, Dependabot이
  한 달에 한 번 업데이트 PR을 엽니다(CI가 통과하면 병합. PR에서는 이미지 단계도 실패하면 CI가 실패합니다).
  병합하면 `main` 이 배포되므로, 그 뒤 `dev` 에 `main` 을 받아 둡니다. 자세한 내용은 `CONTRIBUTING.md` 의 Build tools.
- 주의: `CNAME`(커스텀 도메인) 파일을 삭제하지 마세요. `baseurl` 은 `""` 로 유지합니다.
- 주의: 맨 위 폴더의 `4fa521d6cc1d0212aa5696ee0a4b94a8.txt` 도 삭제하지 마세요. `main` 이 배포될 때마다
  바뀐 페이지를 네이버와 빙에 알리는 IndexNow 의 키 파일입니다(공개되어 있는 것이 정상입니다).
- 상세 안내는 [`CONTRIBUTING.md`](CONTRIBUTING.md), 설계 결정 기록은 [`DECISIONS.md`](DECISIONS.md)
  를 참고하세요.

## 문의

사이트 관련 문의나 수정 요청은 관리자 **Chanjoong Kim** 에게 연락 주세요.
GitHub [@chanjoongx](https://github.com/chanjoongx) · cj@chanjoongx.com
