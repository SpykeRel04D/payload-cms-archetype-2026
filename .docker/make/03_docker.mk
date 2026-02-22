ifndef PROJECT_NAME
$(error PROJECT_NAME must be defined before loading make/02_docker.mk)
endif

ENV ?= dev
UID ?= $(shell id -u)
DOCKER_COMPOSE = docker compose --file .docker/docker-compose.yaml $(DOCKER_COMPOSE_ENV_FILE) --project-name $(PROJECT_NAME)

ifeq ($(ENV), prod)
  DOCKER_COMPOSE_ENV_FILE = --file .docker/docker-compose.prod.yaml
else
  DOCKER_COMPOSE_ENV_FILE =
endif

up: setup ## Start the containers.
	$(DOCKER_COMPOSE) up --wait
.PHONY: up

up-attach: setup ## Start the containers and attach to the logs.
	$(DOCKER_COMPOSE) up
.PHONY: up-attach

build: ## Build the containers.
	$(DOCKER_COMPOSE) build --build-arg UID=$(UID)
.PHONY: build

halt: ## Stop the containers.
	$(DOCKER_COMPOSE) stop
.PHONY: halt

destroy: ## Stop and remove the containers.
	$(DOCKER_COMPOSE) down --remove-orphans --volumes
.PHONY: destroy

ps: ## List the containers.
	$(DOCKER_COMPOSE) ps
.PHONY: ps

logs: ## Follow the logs.
	$(DOCKER_COMPOSE) logs --follow
.PHONY: logs

pull: ## Pull the latest images.
	$(DOCKER_COMPOSE) pull
.PHONY: pull

prod:
	ENV=prod $(MAKE) build up
.PHONY: prod
