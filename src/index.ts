import { createIoCContainer } from "./ioc";
import type { User } from "./types";

const ioc = createIoCContainer();

const renderUsers = async () => {
  // Here i resolve usersService with all dependencies injected
  const usersService = ioc.resolve("Users");
  const users = await usersService.getUsers();

  const listNode = document.getElementById("users-list");
  users.forEach((user: User) => {
    const listItemNode = document.createElement("li");
    listItemNode.innerHTML = user.name;
    listNode.appendChild(listItemNode);
  });
};

const app = () => {
  const config = (window as any).__CONFIG__;
  delete (window as any).__CONFIG__;

  ioc.register("apiConfig", config.api);
  renderUsers();
};

window.onload = () => {
  const logger = ioc.resolve("Logger");
  logger.info("Page is loaded.");

  app();
};
