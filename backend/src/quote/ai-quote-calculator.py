"""
AI报价计算器 - 基础版算法
根据项目类型、功能点数、复杂度系数计算报价
"""

from typing import Dict, List, Optional
from decimal import Decimal
from enum import Enum


class ProjectType(str, Enum):
    """项目类型枚举"""
    MINIPROGRAM = "miniprogram"  # 小程序
    APP = "app"  # APP
    WEBSITE = "website"  # 官网
    SYSTEM = "system"  # 企业系统


class Complexity(str, Enum):
    """复杂度枚举"""
    SIMPLE = "simple"  # 简单
    MEDIUM = "medium"  # 中等
    COMPLEX = "complex"  # 复杂


class QuoteCalculator:
    """报价计算器"""

    # 基础价格配置（项目类型 -> 基础价格）
    BASE_PRICES = {
        ProjectType.MINIPROGRAM: Decimal("15000"),
        ProjectType.APP: Decimal("80000"),
        ProjectType.WEBSITE: Decimal("20000"),
        ProjectType.SYSTEM: Decimal("50000"),
    }

    # 功能点单价配置（项目类型 -> 功能点单价）
    FEATURE_UNIT_PRICES = {
        ProjectType.MINIPROGRAM: Decimal("3000"),
        ProjectType.APP: Decimal("8000"),
        ProjectType.WEBSITE: Decimal("2500"),
        ProjectType.SYSTEM: Decimal("5000"),
    }

    # 复杂度系数配置
    COMPLEXITY_COEFFICIENTS = {
        Complexity.SIMPLE: Decimal("0.8"),
        Complexity.MEDIUM: Decimal("1.0"),
        Complexity.COMPLEX: Decimal("1.5"),
    }

    # 特定功能点价格配置（可选，用于更精确的定价）
    FEATURE_PRICES = {
        ProjectType.MINIPROGRAM: {
            "支付": Decimal("5000"),
            "物流": Decimal("3000"),
            "会员": Decimal("2000"),
            "优惠券": Decimal("1500"),
            "直播": Decimal("8000"),
            "社交": Decimal("4000"),
        },
        ProjectType.APP: {
            "支付": Decimal("12000"),
            "推送": Decimal("5000"),
            "地图": Decimal("8000"),
            "社交": Decimal("10000"),
            "直播": Decimal("15000"),
        },
        ProjectType.WEBSITE: {
            "支付": Decimal("4000"),
            "会员": Decimal("3000"),
            "多语言": Decimal("5000"),
            "SEO": Decimal("2000"),
        },
        ProjectType.SYSTEM: {
            "权限管理": Decimal("8000"),
            "报表": Decimal("6000"),
            "工作流": Decimal("10000"),
            "数据分析": Decimal("8000"),
        },
    }

    @classmethod
    def calculate(
        cls,
        project_type: ProjectType,
        features: List[str],
        complexity: Complexity = Complexity.MEDIUM,
        custom_feature_count: Optional[int] = None,
    ) -> Dict:
        """
        计算报价

        Args:
            project_type: 项目类型
            features: 功能点列表
            complexity: 复杂度
            custom_feature_count: 自定义功能点数量（如果features中包含未定义的功能）

        Returns:
            包含报价详情的字典
        """
        # 1. 获取基础价格
        base_price = cls.BASE_PRICES.get(project_type, Decimal("0"))

        # 2. 计算功能点价格
        feature_price = cls._calculate_feature_price(
            project_type, features, custom_feature_count
        )

        # 3. 获取复杂度系数
        complexity_coeff = cls.COMPLEXITY_COEFFICIENTS.get(
            complexity, Decimal("1.0")
        )

        # 4. 计算总价
        subtotal = base_price + feature_price
        total_price = subtotal * complexity_coeff

        # 5. 计算预估工时（用于参考）
        estimated_hours = cls._estimate_hours(
            project_type, len(features), complexity
        )

        # 6. 计算交付周期（天）
        delivery_days = cls._estimate_delivery_days(
            project_type, len(features), complexity
        )

        return {
            "base_price": float(base_price),
            "feature_price": float(feature_price),
            "feature_count": len(features),
            "complexity": complexity.value,
            "complexity_coeff": float(complexity_coeff),
            "subtotal": float(subtotal),
            "total_price": float(total_price),
            "estimated_hours": estimated_hours,
            "delivery_days": delivery_days,
            "features": features,
        }

    @classmethod
    def _calculate_feature_price(
        cls,
        project_type: ProjectType,
        features: List[str],
        custom_feature_count: Optional[int] = None,
    ) -> Decimal:
        """
        计算功能点价格

        优先使用特定功能点价格，如果没有则使用功能点单价
        """
        feature_prices = cls.FEATURE_PRICES.get(project_type, {})
        unit_price = cls.FEATURE_UNIT_PRICES.get(project_type, Decimal("0"))

        total_price = Decimal("0")
        custom_count = 0

        for feature in features:
            # 检查是否有特定价格
            if feature in feature_prices:
                total_price += feature_prices[feature]
            else:
                custom_count += 1

        # 自定义功能点使用单价计算
        if custom_count > 0:
            total_price += unit_price * Decimal(str(custom_count))

        # 如果提供了自定义功能点数量，也计算进去
        if custom_feature_count:
            total_price += unit_price * Decimal(str(custom_feature_count))

        return total_price

    @classmethod
    def _estimate_hours(
        cls, project_type: ProjectType, feature_count: int, complexity: Complexity
    ) -> int:
        """
        估算工时（小时）

        基础工时 + 功能点工时 × 复杂度系数
        """
        base_hours = {
            ProjectType.MINIPROGRAM: 200,
            ProjectType.APP: 800,
            ProjectType.WEBSITE: 300,
            ProjectType.SYSTEM: 600,
        }

        feature_hours_per_feature = {
            ProjectType.MINIPROGRAM: 20,
            ProjectType.APP: 40,
            ProjectType.WEBSITE: 25,
            ProjectType.SYSTEM: 35,
        }

        base = base_hours.get(project_type, 0)
        feature_hours = feature_count * feature_hours_per_feature.get(
            project_type, 0
        )
        coeff = cls.COMPLEXITY_COEFFICIENTS.get(complexity, Decimal("1.0"))

        total_hours = int((base + feature_hours) * float(coeff))
        return total_hours

    @classmethod
    def _estimate_delivery_days(
        cls, project_type: ProjectType, feature_count: int, complexity: Complexity
    ) -> int:
        """
        估算交付周期（天）

        基于工时的估算，假设每天工作8小时
        """
        hours = cls._estimate_hours(project_type, feature_count, complexity)
        days = hours // 8  # 每天8小时

        # 最小周期
        min_days = {
            ProjectType.MINIPROGRAM: 30,
            ProjectType.APP: 60,
            ProjectType.WEBSITE: 45,
            ProjectType.SYSTEM: 90,
        }

        return max(days, min_days.get(project_type, 30))


def calculate_quote(
    project_type: str,
    features: List[str],
    complexity: str = "medium",
    custom_feature_count: Optional[int] = None,
) -> Dict:
    """
    报价计算入口函数

    Args:
        project_type: 项目类型（miniprogram/app/website/system）
        features: 功能点列表
        complexity: 复杂度（simple/medium/complex）
        custom_feature_count: 自定义功能点数量

    Returns:
        报价详情字典
    """
    calculator = QuoteCalculator()
    return calculator.calculate(
        ProjectType(project_type),
        features,
        Complexity(complexity),
        custom_feature_count,
    )


# 使用示例
if __name__ == "__main__":
    # 示例1: 小程序开发
    result = calculate_quote(
        project_type="miniprogram",
        features=["支付", "物流", "会员", "优惠券"],
        complexity="medium",
    )
    print("小程序报价结果:")
    print(f"总价: ¥{result['total_price']:,.2f}")
    print(f"交付周期: {result['delivery_days']}天")
    print(f"功能点: {result['features']}")

    # 示例2: APP开发
    result2 = calculate_quote(
        project_type="app",
        features=["支付", "推送", "地图", "社交"],
        complexity="complex",
    )
    print("\nAPP报价结果:")
    print(f"总价: ¥{result2['total_price']:,.2f}")
    print(f"交付周期: {result2['delivery_days']}天")

