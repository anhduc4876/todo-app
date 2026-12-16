# BÁO CÁO THỰC HÀNH CI/CD

- Họ tên: Nguyễn Văn Anh Đức  - MSSV: 25520339
- Repo: https://github.com/anhduc4876/todo-app
- Website production: https://todo-app-sigma-lime-63.vercel.app

## Phần 1 – Website + test
- Số test: unit = 15 (src/lib/todo.test.js), giao diện = 5 (src/App.test.jsx), E2E = 2 (e2e/todo.spec.js).
- Ảnh `npm test` (20 test pass): ![](images/p1-npm-test.png)
- Ảnh `npm run test:e2e` (2 passed): ![](images/p1-e2e.png)

## Phần 2 – GitHub Actions
- Ảnh workflow xanh: ![](images/p2-ci-xanh.webp)
- PR #1 bị CI đỏ: ![](images/p2-pr-do.webp)
- Dòng log chỉ ra test sai (`Unable to find an element with the text: Còn 2 việc`): ![](images/p2-ci-do-loi-test.webp)

## Phần 3 – Pull request và bảo vệ nhánh
- Cấu hình bảo vệ nhánh: ![](images/p3-ruleset-1.webp) ![](images/p3-ruleset-2.webp)
- Push thẳng lên main bị từ chối (GH013): ![](images/p3-push-bi-chan.png)
- Nút merge bị khóa khi test đỏ: ![](images/p3-merge-khoa.webp)
- PR đã merge: #2 (đếm ký tự), #3 (nút xóa việc đã xong), #4 (đổi tiêu đề)
- PR #3 có xung đột phải giải quyết: ![](images/p3-pr-xung-dot.webp)
- Job e2e từng đỏ do lỗi 403 khi tải gói của máy ảo, không phải lỗi code: ![](images/p3-ci-loi-ha-tang.webp)

## Phần 4 – Vercel
- Link preview: https://todo-app-git-feature-doi-tieu-de-duckkky.vercel.app
- Link production: https://todo-app-sigma-lime-63.vercel.app
- So sánh preview và production: ![](images/p4-preview-vs-production.webp)
- Thời gian từ lúc bấm Merge đến lúc production đổi tiêu đề: 6,30 giây (đo bằng đồng hồ bấm giờ, F5 thủ công). Đối chiếu trang Deployments của Vercel: bản production từ "Merge pull request #4" có thời gian build 5 giây, phù hợp với số đo. ![](images/p4-deployments.webp)

## Mở rộng A / B (nếu làm)
Không thực hiện (phần không bắt buộc).
