# commento refactoring.py
# This code defines a class called AdvertisingProvider that represents an advertising provider
# with various attributes such as name, cost, visualization, click, conversion, and gain.
# The class also includes methods to calculate metrics and to print a summary table.
import pandas as pd

pd.set_option('display.max_columns', None)
pd.set_option('display.width', 400)


class AdvertisingProvider:
    def __init__(self, name, cost, visualization, click, conversion, gain):
        self.name = name
        self.cost = cost
        self.visualization = visualization
        self.click = click
        self.conversion = conversion
        self.gain = gain

    def get_total_cost(self):
        return self.cost

    def calculate_conversion_rate(self):
        return self.conversion / self.visualization if self.visualization > 0 else 0

    def calculate_cost_per_click(self):
        return self.gain / self.click if self.click > 0 else 0

    def calculate_cost_per_conversion(self):
        return self.gain / self.conversion if self.conversion > 0 else 0

    def calculate_roi(self):
        return (self.gain - self.cost) / self.cost if self.cost > 0 else 0

    def __str__(self):
        return (
            f"Provider:{self.name}: Cost={self.cost}, Visualization={self.visualization}, "
            f"Click={self.click}, Conversion={self.conversion}, Gain={self.gain}"
        )


def main():
    provider_list = [
        AdvertisingProvider("Google Ads", 1000, 100000, 55000, 200, 5000),
        AdvertisingProvider("Facebook Ads", 800, 80000, 41000, 150, 4000),
        AdvertisingProvider("Instagram Ads", 600, 60000, 32000, 100, 3000),
        AdvertisingProvider("Twitter Ads", 400, 40000, 22000, 50, 2000),
        AdvertisingProvider("LinkedIn Ads", 200, 20000, 11000, 25, 1000),
    ]

    provider_dict_list = [
        {
            "name": p.name,
            "cost": p.cost,
            "visualization": p.visualization,
            "click": p.click,
            "conversion": p.conversion,
            "gain": p.gain,
            "rate_of_conversion": p.calculate_conversion_rate(),
            "cost_per_click": p.calculate_cost_per_click(),
            "cost_per_conversion": p.calculate_cost_per_conversion(),
            "roi": p.calculate_roi(),
        }
        for p in provider_list
    ]

    provider_df = pd.DataFrame(provider_dict_list)
    print(provider_df)


if __name__ == "__main__":
    main()

