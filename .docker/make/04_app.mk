lint-qa:	
	pnpm run fix:lint
	pnpm run lint	
	pnpm exec playwright install chromium webkit firefox
	pnpm run test:e2e
.PHONY: lint-qa