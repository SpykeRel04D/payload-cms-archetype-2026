dotenv: copy-base-dotenv ## Setup the environment variables for local development.
.PHONY: dotenv

copy-base-dotenv: ## Create the base .env file using .env.example.
	cp .env.example .env
.PHONY: copy-base-dotenv
