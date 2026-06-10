export type AppEnvironment = 'development' | 'production' | 'test';

export class AppConfig {
  private static instance: AppConfig;
  readonly appName: string;
  readonly environment: AppEnvironment;
  readonly currency: string;

  private constructor() {
    this.appName = 'Subscription Billing System';
    this.environment = (process.env.NODE_ENV as AppEnvironment) ?? 'development';
    this.currency = 'USD';
  }

  static getInstance(): AppConfig {
    if (!AppConfig.instance) {
      AppConfig.instance = new AppConfig();
    }
    return AppConfig.instance;
  }
}
