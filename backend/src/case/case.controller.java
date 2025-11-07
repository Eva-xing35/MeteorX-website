package com.meteorx.case.controller;

import com.meteorx.case.dto.CaseQueryDto;
import com.meteorx.case.dto.CaseResponseDto;
import com.meteorx.case.service.CaseService;
import com.meteorx.common.dto.PageResult;
import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import io.swagger.annotations.ApiParam;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;

@Api(tags = "案例管理")
@RestController
@RequestMapping("/api/case")
@RequiredArgsConstructor
public class CaseController {

    private final CaseService caseService;

    @ApiOperation("查询案例列表（支持筛选和分页）")
    @GetMapping
    public ResponseEntity<PageResult<CaseResponseDto>> getCases(
            @ApiParam(value = "项目类型", example = "miniprogram") @RequestParam(required = false) String category,
            @ApiParam(value = "行业分类", example = "电商") @RequestParam(required = false) String industry,
            @ApiParam(value = "关键词搜索", example = "电商") @RequestParam(required = false) String keyword,
            @ApiParam(value = "是否精选", example = "true") @RequestParam(required = false) Boolean isFeatured,
            @ApiParam(value = "页码", example = "1") @RequestParam(defaultValue = "1") Integer page,
            @ApiParam(value = "每页数量", example = "10") @RequestParam(defaultValue = "10") Integer pageSize
    ) {
        CaseQueryDto queryDto = CaseQueryDto.builder()
                .category(category)
                .industry(industry)
                .keyword(keyword)
                .isFeatured(isFeatured)
                .page(page)
                .pageSize(pageSize)
                .build();

        PageResult<CaseResponseDto> result = caseService.getCases(queryDto);
        return ResponseEntity.ok(result);
    }

    @ApiOperation("查询案例详情")
    @GetMapping("/{id}")
    public ResponseEntity<CaseResponseDto> getCaseDetail(
            @ApiParam(value = "案例ID", required = true) @PathVariable Long id
    ) {
        CaseResponseDto caseDetail = caseService.getCaseById(id);
        return ResponseEntity.ok(caseDetail);
    }

    @ApiOperation("获取案例分类列表")
    @GetMapping("/categories")
    public ResponseEntity<List<String>> getCategories() {
        List<String> categories = caseService.getCategories();
        return ResponseEntity.ok(categories);
    }

    @ApiOperation("获取行业分类列表")
    @GetMapping("/industries")
    public ResponseEntity<List<String>> getIndustries() {
        List<String> industries = caseService.getIndustries();
        return ResponseEntity.ok(industries);
    }
}

